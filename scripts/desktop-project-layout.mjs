import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

// Exercise the rendered cards with real, isolated projects and unequal service counts.
export async function checkProjectLayout({ root, page, api, until }) {
  const prefix = "layout-" + randomUUID().slice(0, 8);
  const names = ["alpha", "bravo", "charlie", "delta"].map(
    (word) => prefix + "-" + word,
  );
  const search = page.getByRole("textbox", { name: "Search dashboard" });
  const cards = page.locator("article").filter({
    has: page.getByRole("button", {
      name: new RegExp("^Actions for " + prefix),
    }),
  });
  const bounds = () =>
    cards.evaluateAll((elements) => {
      const rects = elements.map((el) => el.getBoundingClientRect());
      return rects.map((r) => ({
        left: r.left,
        right: r.right,
        width: r.width,
        height: r.height,
        top: r.top - rects[0].top,
        bottom: r.bottom - rects[0].top,
      }));
    });
  const near = (a, b) => Math.abs(a - b) <= 1;
  const packed = (rects) => {
    if (rects.length !== 4) return false;
    const columns = new Map();
    for (const r of rects) {
      const column = columns.get(r.left) ?? [];
      column.push(r);
      columns.set(r.left, column);
    }
    const [left, right] = [...columns.values()].sort(
      (a, b) => a[0].left - b[0].left,
    );
    return (
      columns.size === 2 &&
      near(left[0].right + 16, right[0].left) &&
      near(left[0].top, right[0].top) &&
      [...columns.values()].every((column) =>
        column.every(
          (r, i) =>
            near(r.width, left[0].width) &&
            (i === 0 || near(r.top - column[i - 1].bottom, 16)),
        ),
      )
    );
  };
  const children = [];
  try {
    for (const [i, name] of names.entries()) {
      const cwd = path.join(root, name);
      await fs.mkdir(cwd);
      await fs.writeFile(
        path.join(cwd, "package.json"),
        JSON.stringify({ name, private: true }),
      );
      const script = path.join(cwd, "server.cjs");
      await fs.writeFile(
        script,
        `
        const http = require("node:http");
        for (let i = 0; i < Number(process.argv[2]); i++) {
          http.createServer((req, res) => res.end("ok")).listen(0, "127.0.0.1");
        }
        process.stdin.resume();
        process.stdin.on("end", () => process.exit());
      `,
      );
      children.push(
        spawn(process.execPath, [script, i === 1 ? "3" : "1"], {
          cwd,
          windowsHide: true,
          stdio: ["pipe", "ignore", "ignore"],
        }),
      );
    }
    await page.getByRole("button", { name: /^Servers/ }).click();
    await search.fill(prefix);
    await api("refresh");
    await until(
      async () =>
        (await cards.count()) === 4 &&
        (await cards
          .getByRole("button", { name: "Details", exact: true })
          .count()) === 6,
      "four live projects with unequal service counts",
    );
    const order = await cards
      .getByRole("button", { name: /^Actions for / })
      .evaluateAll((buttons) =>
        buttons.map((b) => b.getAttribute("aria-label")),
      );
    assert.deepEqual(
      order,
      names.map((name) => "Actions for " + name),
    );
    for (let i = 0; i < names.length - 1; i++) {
      await cards
        .nth(i)
        .getByRole("button", { name: "Open in VS Code" })
        .focus();
      await page.keyboard.press("Tab");
      assert.equal(
        await page.locator(":focus").getAttribute("aria-label"),
        order[i + 1],
      );
    }
    const initial = await until(async () => {
      const rects = await bounds();
      return packed(rects) && rects[1].height > rects[0].height + 100 && rects;
    }, "two equal-width columns with independent 16px gaps");
    const details = cards
      .first()
      .getByRole("button", { name: "Details", exact: true });
    await details.click();
    let previousHeight;
    await until(async () => {
      const rects = await bounds();
      const height = rects[0]?.height;
      const settled = height === previousHeight;
      previousHeight = height;
      return (
        packed(rects) &&
        settled &&
        height > initial[0].height + 30 &&
        rects
          .slice(0, 2)
          .every(
            (r, i) =>
              near(r.left, initial[i].left) && near(r.top, initial[i].top),
          )
      );
    }, "expanded Details settles with both leading cards anchored and the gaps intact");
    assert(await details.evaluate((el) => el === document.activeElement));
    await page.keyboard.press("Enter");
    await until(async () => {
      const rects = await bounds();
      return (
        packed(rects) &&
        rects.every(
          (r, i) =>
            near(r.top, initial[i].top) && near(r.height, initial[i].height),
        )
      );
    }, "collapsed Details restores the original card positions");
    await search.fill(names[3]);
    await until(async () => {
      if ((await cards.count()) !== 1) return false;
      const [cardWidth, gridWidth] = await cards.evaluate((card) => [
        card.getBoundingClientRect().width,
        card.parentElement.getBoundingClientRect().width,
      ]);
      return near(cardWidth, (gridWidth - 16) / 2);
    }, "one search result keeps a single column's width");
    await search.fill(prefix);
    await until(
      async () => packed(await bounds()),
      "restored projects repack after search",
    );
  } finally {
    for (const child of children) child.kill();
    await search.fill("");
  }
}
