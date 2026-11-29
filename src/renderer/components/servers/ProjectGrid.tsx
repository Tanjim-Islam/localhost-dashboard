import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function ProjectGrid({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    let cards: HTMLElement[] = [];

    const pack = () => {
      const gap = parseFloat(getComputedStyle(grid).rowGap);
      const heights = cards.map((card) => parseFloat(getComputedStyle(card).height));
      const nextTop = [0, 0];

      // Keep the sorted DOM and tab order. A shared grid track grows to fit
      // the taller column, while each card starts below its own predecessor.
      cards.forEach((card, index) => {
        const column = nextTop[0] <= nextTop[1] ? 0 : 1;
        card.style.gridRowStart = "1";
        card.style.gridColumnStart = String(column + 1);
        card.style.marginBlockStart = nextTop[column] + "px";
        nextTop[column] += heights[index] + gap;
      });
    };

    const resize = new ResizeObserver(pack);
    const observeCards = () => {
      resize.disconnect();
      cards = Array.from(grid.querySelectorAll<HTMLElement>(":scope > article"));
      for (const card of cards) resize.observe(card, { box: "border-box" });
      pack();
    };
    observeCards();
    const changes = new MutationObserver(observeCards);
    changes.observe(grid, { childList: true });
    return () => {
      changes.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 items-start gap-4">
      {children}
    </div>
  );
}
