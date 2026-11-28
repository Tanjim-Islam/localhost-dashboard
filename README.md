<div align="center">

<img src="src-tauri/icons/128x128@2x.png" width="112" alt="Localhost Dashboard icon" />

# Localhost Dashboard

**Every dev server on your machine, in one calm little window.**

A fast native desktop app, built with Rust and Tauri, that finds your local servers on any port, groups them by project, and lets you open, restart, or safely stop them in one click.

<p>
  <a href="https://github.com/Tanjim-Islam/localhost-dashboard/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Tanjim-Islam/localhost-dashboard?style=flat-square&color=87c3a5&label=release" /></a>
  <a href="https://github.com/Tanjim-Islam/localhost-dashboard/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/Tanjim-Islam/localhost-dashboard/total?style=flat-square&color=f2beb2" /></a>
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-2b2b2b?style=flat-square" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-2b2b2b?style=flat-square" />
</p>
<p>
  <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2-24C8DB?style=flat-square&logo=tauri&logoColor=white" />
  <img alt="Rust" src="https://img.shields.io/badge/Rust-stable-B7410E?style=flat-square&logo=rust&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" />
</p>

[**Download**](#-download) · [**Features**](#-features) · [**Tour**](#%EF%B8%8F-a-quick-tour) · [**Shortcuts**](#%EF%B8%8F-keyboard-shortcuts) · [**Development**](#%EF%B8%8F-development)

<br />

<img src="docs/screenshots/hero.png" alt="Localhost Dashboard in dark and light mode, showing projects with their running services" width="100%" />

</div>

<br />

## 🤔 Why?

You start `npm run dev` in one terminal, a Python API in another, Storybook in a third. An hour later you have no idea what is running on `:3000`, which tab owns `:8000`, or why `:5173` is taken.

Localhost Dashboard answers that at a glance. It watches every local TCP listener, works out which project each one belongs to, and gives you the actions you actually need: **Open**, **Copy URL**, **Restart**, and **Stop**. No config, no port lists, no remote scanning.

<br />

## 📦 Download

<table>
  <tr>
    <th align="left">Platform</th>
    <th align="left">Get it</th>
    <th align="left">Notes</th>
  </tr>
  <tr>
    <td>🪟 <b>Windows 10/11</b> (x64)</td>
    <td><a href="https://github.com/Tanjim-Islam/localhost-dashboard/releases/latest"><code>Localhost-Dashboard-Setup-&lt;version&gt;.exe</code></a></td>
    <td>About 5 MB. Installs WebView2 if missing. A portable <code>.exe</code> is also attached.</td>
  </tr>
  <tr>
    <td>🍎 <b>macOS</b> (Apple Silicon + Intel)</td>
    <td><a href="https://github.com/Tanjim-Islam/localhost-dashboard/releases/latest"><code>Localhost-Dashboard-&lt;version&gt;-universal.dmg</code></a></td>
    <td>Universal build. Ad hoc signed, so the first launch may show a Gatekeeper prompt.</td>
  </tr>
  <tr>
    <td>🐧 <b>Linux</b></td>
    <td><a href="#%EF%B8%8F-development">Build from source</a></td>
    <td>Discovery and project management work. Native stop and restart are Windows and macOS only.</td>
  </tr>
</table>

Installed apps update themselves from GitHub Releases.

<br />

## ✨ Features

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>🔎 Zero-config discovery</h3>
      Finds every local TCP listener on any port, IPv4 and IPv6, every 5 seconds. Detects Vite, Next.js, Astro, Angular, Nuxt and more, with a color accent for each.
    </td>
    <td width="33%" valign="top">
      <h3>🗂️ Grouped by project</h3>
      Services are matched to their real project folder, including monorepos. Add names, notes, pins, and bookmarks that survive restarts and port changes.
    </td>
    <td width="33%" valign="top">
      <h3>⚡ One-click actions</h3>
      Open in the browser, copy the URL, restart with the original launch context, or stop a service. Open the project in a terminal, file explorer, or VS Code.
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h3>💚 Health at a glance</h3>
      Live HTTP checks with response times. Green for healthy, amber for slow, red for down. CPU and memory for every service.
    </td>
    <td width="33%" valign="top">
      <h3>🛡️ Safe by design</h3>
      Every stop and restart re-verifies the exact process, project, and ports in Rust first. System processes and the dashboard itself are protected.
    </td>
    <td width="33%" valign="top">
      <h3>🧰 More than servers</h3>
      Inventory your developer CLIs, manage AutoHotkey scripts, and keep secret ENV keys masked. All from the same window.
    </td>
  </tr>
</table>

<br />

## 🖼️ A quick tour

### Projects and services

Each card is a project. Each row is a service inside it, with its framework, port, CPU, memory, and live health. Tick a few rows and use **Stop Selected**, or stop the whole project from its menu. Search filters the view but never changes what is selected.

<img src="docs/screenshots/servers-dark.png" alt="Servers tab with four projects and their services" width="100%" />

<br />

### Recently stopped, apps, and everything else

The **More services** drawer keeps the extras out of your way:

- **Recently stopped** services, grouped by project, with a one-click **Start** that relaunches them exactly as they ran before.
- **Application services** such as Ollama, which you can still stop individually.
- **Other local listeners** like databases, labeled with their real Windows service or process name.

<img src="docs/screenshots/more-services.png" alt="More services drawer with recently stopped services and application services" width="100%" />

<br />

### Activity history

See what happened and when: services appearing, listeners disappearing, HTTP failures and recoveries, port reuse, and verified restarts. Available globally or per project, capped at 500 events.

<img src="docs/screenshots/activity.png" alt="Activity dialog listing recent service events" width="100%" />

<br />

### CLIs <sub>Windows and macOS</sub>

Press **Scan Now** to build an inventory of the developer tools on your machine. It walks your PATH once, reads npm, pnpm, pipx, Cargo, Scoop, Winget, Homebrew, and more, then shows every product with its versions, sources, and health.

- Spot **duplicate installs**, **PATH conflicts**, **shadowed** binaries, and **broken shims**.
- **Copy command** gives you the exact path, quoted for PowerShell, Command Prompt, or a macOS shell.
- After each scan, a summary shows what was added, removed, or changed.
- Uninstall is deliberately narrow: only npm, pipx, Cargo, qualified Scoop, and Homebrew formulas, after re-checking exact ownership.

<img src="docs/screenshots/clis.png" alt="CLIs tab with an expanded product showing two installations" width="100%" />

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>AutoHotkey scripts <sub>Windows</sub></h3>
      Every running AHK script with its CPU, memory, and uptime. Edit, reveal, restart, copy the path, or kill it. Recently used scripts stay one click away.
    </td>
    <td width="50%" valign="top">
      <h3>ENV keys <sub>Windows</sub></h3>
      User and machine variables that look like secrets (<code>KEY</code>, <code>TOKEN</code>, <code>SECRET</code>...). Values stay masked until you reveal, copy, or edit, and hide again after 15 seconds.
    </td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/ahk-scripts.png" alt="AHK Scripts tab" /></td>
    <td width="50%"><img src="docs/screenshots/env-keys.png" alt="ENV Keys tab with masked values" /></td>
  </tr>
</table>

<br />

### Make it yours

Light, dark, or follow the system. Pick from several light and dark palettes and font presets. Status colors stay consistent in every theme: green means good, red means danger. Settings also cover the scan interval, start at login, close to tray, notifications, and the global hotkey.

<img src="docs/screenshots/settings.png" alt="Settings panel with appearance, startup, and notification options" width="100%" />

<br />

## ⌨️ Keyboard shortcuts

| Action | Windows / Linux | macOS |
| --- | --- | --- |
| Show or hide the dashboard (global) | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> | <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> |
| Refresh | <kbd>F5</kbd> or <kbd>Ctrl</kbd> + <kbd>R</kbd> | <kbd>⌘</kbd> + <kbd>R</kbd> |
| Open settings | <kbd>Ctrl</kbd> + <kbd>,</kbd> | <kbd>⌘</kbd> + <kbd>,</kbd> |

On Linux the global default is <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>. You can record any shortcut in **Settings → Global hotkey**.

<br />

## 🧭 Platform support

| | Windows | macOS | Linux |
| --- | :---: | :---: | :---: |
| Server discovery, projects, health, history | ✅ | ✅ | ✅ |
| Verified Stop and Restart | ✅ | ✅ | ➖ |
| CLIs inventory | ✅ | ✅ | ➖ |
| AutoHotkey scripts | ✅ | ➖ | ➖ |
| ENV keys | ✅ | ➖ | ➖ |
| Tray icon, global hotkey, start at login | ✅ | ✅ | ✅ |

<br />

## 🔍 How it works

<details>
<summary><b>Discovery and project detection</b></summary>
<br />

Discovery reads the native Windows TCP tables, macOS `lsof` output, or Linux procfs, and observes every local TCP listener on any port. Transient query failures keep the previous results, and a service only disappears after two successful scans without it.

Project detection uses native working directories, script paths, manifests, and repository or workspace boundaries. A runtime name or port number alone never proves a development project. Uncertain services stay unassigned, and you can correct any association with **Change project** in the service details. Project identity survives process and port changes; moving the project folder creates a new identity.

</details>

<details>
<summary><b>Safe Stop</b></summary>
<br />

**Stop Selected** uses explicit checkboxes, and **Stop This Project** targets the verified services of one project. Before anything is terminated, the Rust backend re-checks each process identity, its project, and every affected port. A changed or unreadable identity blocks the action. System processes and the dashboard itself are protected.

Verified stops disappear immediately. Services stopped outside the app are retired by an independent one-second listener check, normally within two to three seconds. A supervisor may start a replacement process on its own.

</details>

<details>
<summary><b>Restart</b></summary>
<br />

**Restart** launches a fresh process, so boot-time configuration and code load again. The app recovers the executable, arguments, working directory, and environment from the running process. For npm scripts it follows the script's launcher, so hooks, workspace selection, and forwarded arguments run again. It also follows development watchers and Python reloaders when their process tree can be identified.

The original process tree must stop before the replacement starts. Success means the new process tree owns every original port for at least one second. On Windows, Ctrl+C is used only when the console holds just the selected tree; otherwise the verified processes are terminated. macOS sends SIGINT. Anything still running after five seconds is terminated. If the port does not return within 45 seconds, the dashboard reports a failure.

The replacement runs in the background and does not reconnect to the original terminal. Launch details stay in memory only. System services, containers, supervisors, and processes with unreadable or ambiguous launch details should be restarted through their owner.

</details>

<details>
<summary><b>CLI scanning and uninstall rules</b></summary>
<br />

The CLIs tab shows its last saved inventory at startup and never inspects the computer until you press **Scan Now**. Unknown commands are never executed. Versions come from package metadata first, and **Verified** only appears after a successful, curated version probe that matches the executable's fingerprint.

Only catalogued tools and commands declared by CLI package sources enter the main list automatically. Other console executables appear under **State → Other discoveries**, where you can add or remove them without running or deleting anything. Application-bundled tools appear under **Bundled tools** and never count as normal installs.

Use **Scan folders → Add folder** for portable tools. Saved folders are scanned up to 8 levels and 2,000 directories, skipping dependency, cache, and linked folders.

In-app uninstall supports npm global packages, pipx applications, Cargo packages, qualified Scoop apps, and Homebrew formulas, and only after exact ownership is re-validated. Everything else is blocked or manual-only. The app never cleans caches, deletes configuration or credentials, installs, updates, or edits your PATH.

</details>

<details>
<summary><b>Storage and privacy</b></summary>
<br />

Settings and inventories are written atomically to the platform configuration directory for `com.localdashboard.app`. Raw command lines, environments, and package-manager output are never persisted. ENV values are fetched only when you explicitly reveal, copy, or edit them. Upgrading from the older Electron build imports your settings, projects, notes, pins, recent scripts, CLI inventory, and appearance preferences automatically.

</details>

<br />

## 🛠️ Development

### Prerequisites

- **Node.js 24**
- A current stable **Rust** toolchain
- The [Tauri system dependencies](https://v2.tauri.app/start/prerequisites/): the MSVC C++ toolchain and WebView2 on Windows, or Xcode Command Line Tools on macOS

### Run it

```bash
npm ci
npm run dev                 # start the app with hot reload
npm run start:test-servers  # optional: spin up some dummy servers to play with
```

### Build

```bash
npm run package       # installers for the current platform
npm run package:mac   # universal macOS build (needs both Apple Rust targets)
```

On Windows the executable lands in `src-tauri/target/release/local-dashboard.exe` and the NSIS installer in `src-tauri/target/release/bundle/nsis/`.

### Test

| Command | What it covers |
| --- | --- |
| `npm test` | Native Rust suite plus React contract tests |
| `npm run test:servers` | Server lifecycle tests with disposable listeners |
| `npm run test:clis` | CLI discovery with fake runners and simulated package inventories |
| `npm run test:desktop` | Windows only. Builds the app and drives the real WebView2 window with isolated data |
| `npm run dev:clis-test` | Launches the app with a labeled CLI fixture inventory |
| `npx tsc --noEmit` · `npm run lint` | Frontend type checks and linting |

None of the tests run a real package-manager uninstall or touch your PATH. See the [migration verification record](docs/tauri-verification.md), [server management notes](docs/server-management.md), and [release procedure](docs/RELEASING.md) for more.

<details>
<summary><b>Project structure</b></summary>
<br />

```text
src-tauri/src/
├── main.rs          desktop host and native command dispatch
├── servers/         TCP discovery, HTTP checks, project identity, history, stop and restart
├── clis/            CLI inventory, package discovery, verification, uninstall
├── automation/      AutoHotkey and Automator scripts, recent scripts, Windows ENV keys
└── settings.rs      settings, atomic storage, first-run migration (with storage.rs, preferences.rs)

src/
├── renderer/        React + Tailwind UI; desktop.ts connects it to the Tauri window
├── shared/          public renderer contracts
└── types/           typed window.api surface
```

</details>

<br />

## ⚠️ Known limitations

- Processes with unreadable identities cannot be stopped from the dashboard. Manage system services and supervisors through their owners.
- Project and framework detection is conservative. Conflicting evidence needs a manual association.
- Native Stop and Restart need Windows or macOS. Linux has discovery and project management.
- CLIs are Windows and macOS only. AutoHotkey and ENV keys are Windows only.
- macOS native controls run in Apple Silicon CI. A live Mac CLI inventory comparison and interactive Intel Mac testing are still outstanding.

<br />

## 📄 License

Released under the [MIT License](package.json).

<div align="center">
<br />
<sub>Built because I kept forgetting what was running on <code>:3000</code>.</sub>
</div>
