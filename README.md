<h1 align="center">DSH Session Colors</h1>

<p align="center">Give any Session a colour and spot it at a glance in the sidebar.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@idoall/dsh-session-colors"><img alt="npm" src="https://img.shields.io/npm/v/@idoall/dsh-session-colors?label=npm&color=CB3837"></a>
  <a href="LICENSE"><img alt="license" src="https://img.shields.io/badge/license-MIT-0F172A"></a>
</p>

<p align="center">English | <a href="README.zh.md">中文</a></p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#compatibility">Compatibility</a> ·
  <a href="#cross-device-and-lan">Cross-device</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#troubleshooting">Troubleshooting</a> ·
  <a href="#security-boundaries">Security</a> ·
  <a href="#limitations">Limitations</a> ·
  <a href="#uninstall">Uninstall</a> ·
  <a href="#development">Development</a>
</p>

> **✅ Supports every DeepSeek Harness version below `0.4.0`** — from `0.1.7-alpha.2` on, the whole `0.3` line and the `0.4.0` prereleases included. Checked on the installed `0.4.0-alpha.1`. See [Compatibility](#compatibility).

> DSH Session Colors is a DeepSeek Harness community plugin. It does not modify
> DSH core and does not rewrite any Session or Workspace data: a mark is only
> "Session id → one colour".

Work is spread across several workspaces, and the workspace list is a wall of
look-alike titles. Once a task finishes, the Session you were just in is hard to
find again — the status dot is idle and the title is one of twenty. **A colour you
chose yourself is the cheapest way to make one row recognisable.**

<p align="center">
  <img src="docs/images/sidebar-chips.png" width="280" alt="Four colour marks in the sidebar: four Sessions in one workspace list, each carrying a differently coloured bar (amber, red, green, blue)">
</p>

## Features

- **A colour mark on the Session row** — a short bar in the row's left padding
  that **deliberately avoids the status dot**, so "which one finished" is never
  covered up.
- **A system-style colour picker** — a large saturation/value field, hue and alpha
  sliders, hex and RGBA fields, seven theme swatches, your saved colours, and
  screen eyedropper where the browser supports `EyeDropper`. It sits in the
  Session header's utilities, not next to the title.
- **Marked once, visible everywhere.** Marks live on the **Host**, not in the
  browser, so a colour chosen on your computer is also there on your phone —
  over a LAN address or a tunnel alike.
- **Visible on a phone too.** A phone turns the sidebar into a drawer, and the
  chips follow it: they travel with the drawer as it slides in, and they are
  painted above it.
- **Changes arrive on their own.** The page re-reads marks when it becomes
  visible again and every 20 seconds, so a colour set on another device shows up
  without a refresh.
- **Never blocks the UI.** The chip layer is click-through and clipped to the
  sidebar's scroll container; the worst case is that a chip does not appear.
- **A failure says so.** When the store cannot be reached, the header control
  shows ⚠ with a reason instead of looking like a Session with no colour.

<p align="center">
  <img src="docs/images/color-picker.png" width="276" alt="The colour picker: saturation/value field, eyedropper button, hue and alpha sliders, hex and RGBA fields, theme swatches, saved colours and a clear button; the colour control in the Session header is above it">
</p>

## Install

Requirements:

- DeepSeek Harness with a Web profile
- Node.js 20 or newer up to DSH `0.2.2`; DSH `0.2.3-alpha.1` and later require Node.js `24.22.3+` (24.x line) or `26.13.1+`
- **Supported DSH versions: every version below `0.4.0`, from `0.1.7-alpha.2` on** — the whole `0.3` line and the `0.4.0` prereleases included — plugin `0.1.27`
  (see [Compatibility](#compatibility))

```sh
dsh plugin --profile <profile> add @idoall/dsh-session-colors@latest
```

The [compatibility table](#compatibility) lists the exact versions, if you need to
pin one to a specific DSH release.

Working on the plugin itself? Install the directory instead:

```sh
dsh plugin --profile <profile> add link:/path/to/dsh-session-colors
```

Then give it a data directory in the profile's `cordis.patch.yml` — the same
shape other plugins that need durability use, because **the plugin never guesses
the profile path**:

```yaml
- id: dsh-session-colors
  config:
    dataDir: /absolute/path/to/profiles/<profile>/data/dsh-session-colors
```

Finally **restart `dsh web`** (the Host half loads only at boot), then refresh the
Web GUI. It also works without `dataDir`, but then marks live only for the life of
the Host process.

## Usage

1. Open the Session you want to mark.
2. Click the colour control in the Session header (🎨 when the Session has no
   colour, the colour itself once it has one).
3. Pick a colour, or paste a hex value. The bar appears on that Session's sidebar
   row immediately.
4. To clear it, open the picker again and click **Clear mark**, or choose the
   transparent swatch among the theme colours.

Opening the picker on a marked Session starts from its current colour. Colours are
stored as HSVA, so alpha round-trips exactly.

<p align="center">
  <img src="docs/images/mobile-drawer.png" width="300" alt="The sidebar drawer on a phone: the same Session list shows colour marks, with amber, red, green and blue visible at once">
</p>

## Compatibility

Current release: plugin **`0.1.27`** supports every DeepSeek Harness version below **`0.4.0`** — from **`0.1.7-alpha.2`** on, the whole `0.3` line and the `0.4.0` prereleases included (re-checked on the installed `0.4.0-alpha.1`). The claim is one range, `>=0.1.7-alpha.2 <0.4.0`: a new `0.3.x` release, or a `0.4.0` prerelease, needs no new plugin release. `0.4.0` and above are out of range.

| Plugin version | DeepSeek Harness supported | npm status | What it is |
| --- | --- | --- | --- |
| **`0.1.27`** | **`>=0.1.7-alpha.2 <0.4.0`** — every version below `0.4.0` (the whole `0.3` line and the `0.4.0` prereleases; oldest `0.1.7-alpha.2`) | `latest` | Widens the compatibility ceiling from `<0.3.1` to `<0.4.0` in `dsh.compatibility.dsh`, `engines.dsh` and both DSH peers, so a new `0.3.x` release or `0.4.0` prerelease needs no plugin release. Records DSH `0.3.0-rc.5` and `0.4.0-alpha.1`: rc.5 changes only the `dsh-client-modules` commit constant; `0.4.0-alpha.1` changes the workspace dialogs/environments, Cordis associated service keys and layout rightbar, none of which this plugin uses — its two slots, session-row markup, drawer attributes, locale/slots services and `webServer.register` are unchanged. No executable code or storage/route change; no migration from `0.1.26`. |
| `0.1.26` | **`>=0.1.7-alpha.2 <0.3.1`** — every version below `0.3.1` (the whole `0.3.0` line; oldest `0.1.7-alpha.2`) | `published` | Range-based compatibility replaces the per-release verified list: `dsh.compatibility.dsh` and the trailing `engines.dsh`/peer branch become `>=0.1.7-alpha.2 <0.3.1` (the tail moves from `<0.4.0` to `<0.3.1`). Records the delta across `0.3.0-rc.3` and `0.3.0-rc.4`: only `dsh-client-modules`' commit constant and the generated slot catalogue change (`app-cast.overlay` and a `cua` occupant); every other package this plugin uses is byte-identical apart from its version, and React is still 19.3.1. No executable code or storage/route change; no migration from `0.1.25`. |
| `0.1.25` | **`0.3.0-rc.2`** (newest), `0.3.0-rc.1`, `0.3.0-alpha.1`, `0.2.3-alpha.4`, `0.2.3-alpha.3`, `0.2.3-alpha.2`, `0.2.2-rc.5`, `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.3.0-rc.2` compatibility: the release after `0.3.0-rc.1`, which is the follow-up to the Computer-use bundle retirement — its single upgrade-guide section only deletes stale CUA build output in a source checkout. `dsh-host-webserver`, `dsh-package-manifest`, `dsh-client-ui-layout`, `dsh-client-ui-conversation`, `dsh-client-ui-workspace` and `dsh-web` are byte-identical apart from `package.json`; `dsh-client-modules` changes only a comment and its release commit constant; `dsh-cordis-client-runner` changes only the generated slot catalogue, where both of this plugin's slots are untouched and the additions belong to Computer use. React is still 19.3.1. No executable code or load-range change; no migration from `0.1.24` is needed. |
| `0.1.24` | `0.3.0-rc.1` (newest), `0.3.0-alpha.1`, `0.2.3-alpha.4`, `0.2.3-alpha.3`, `0.2.3-alpha.2`, `0.2.2-rc.5`, `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.3.0-rc.1` compatibility: the release after `0.3.0-alpha.1`, whose plugin-facing packages are unchanged — `dsh-client-ui-layout`, `dsh-client-ui-conversation` and `dsh-web` differ only in version, `dsh-client-ui-workspace`'s client bundle is byte-identical, the slot catalogue changes only outside this plugin's two slots, and React is still 19.3.1. No executable code or load-range change; no migration from `0.1.23` is needed. |
| `0.1.23` | `0.3.0-alpha.1` (alpha), `0.2.3-alpha.4`, `0.2.3-alpha.3`, `0.2.3-alpha.2`, `0.2.2-rc.5`, `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.3.0-alpha.1` compatibility, the release npm's `alpha` tag has carried since 2026-12-12. None of its 22 upgrade-guide entries reaches this plugin's slots, routes, client module table or Session-row markup, so no executable code changes; the load range gains the `0.3.0-alpha.1` alternative and no migration from `0.1.22` is needed. |
| `0.1.22` | `0.2.3-alpha.4` (alpha), `0.2.3-alpha.3`, `0.2.3-alpha.2`, `0.2.2-rc.5`, `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.2.3-alpha.4` compatibility, where React and React DOM are provided to the browser module table by the new `@deepseek-ai/dsh-client-ui-react` row instead of the shell's static module table. `require('react')` / `require('react-dom')` still resolve, so no executable change; the load range gains the alpha.4 alternative and no migration from `0.1.21` is needed. |
| **`0.1.21`** | **`0.2.3-alpha.3`** (alpha), `0.2.3-alpha.2`, `0.2.2-rc.5`, `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.2.3-alpha.3` compatibility and widens the declared React peer to admit the React 19.3 runtime that release gives client plugins while still admitting older shells' React 18. No executable, storage-format or route change; no migration from `0.1.20`. |
| **`0.1.20`** | **`0.2.3-alpha.2`** (alpha), `0.2.2-rc.5` (RC), `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Fixes Host-route authentication for DSH `0.2.3`, where `connection.requestRejection` was replaced by the route declaration's `auth` field, and records `0.2.3-alpha.2` compatibility. No storage-format change; no migration from `0.1.19`. |
| **`0.1.19`** | **`0.2.2-rc.5`** (RC), `0.2.2-rc.4`, `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.2.2-rc.5` compatibility. Executable code and load range unchanged; no migration from `0.1.18`. |
| `0.1.18` | `0.2.2-rc.4` (RC), `0.2.2-rc.3`, `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | `published` | Records DSH `0.2.2-rc.4` compatibility. Executable code and load range unchanged; no migration from `0.1.17`. |
| `0.1.17` | `0.2.2-rc.3` (RC), `0.2.2-rc.1`, `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Declares the picker panel's own macOS Desktop window region (`data-window-drag-exclude`), which DSH `0.2.2-rc.1` made necessary for a custom overlay inside a drag row. Host, storage format and load range unchanged; no migration from `0.1.16`. |
| `0.1.16` | `0.2.2-rc.1` (RC), `0.2.2-alpha.3`, `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Records DSH `0.2.2-rc.1` compatibility. Executable code and load range unchanged; no migration from `0.1.15`. |
| `0.1.15` | `0.2.2-alpha.3` (alpha), `0.2.2-alpha.2`, `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Fixes chip tracking for the alpha.3 native drawer with reduced motion or instant close. Host and load range unchanged; no migration from `0.1.14`. |
| `0.1.14` | `0.2.2-alpha.2` (alpha), `0.2.1-rc.4`, `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Records DSH `0.2.2-alpha.2` compatibility and adds the `0.2.2` prerelease tuple to the declared load range. No executable-code change; upgrading from `0.1.13` needs no migration. |
| `0.1.13` | `0.2.1-rc.4` (RC), `0.2.1-rc.3`, `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Records DSH `0.2.1-rc.4` compatibility. No executable-code or load-range change; upgrading from `0.1.12` needs no migration. |
| `0.1.12` | `0.2.1-rc.3` (RC), `0.2.1-rc.2`, `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Records DSH `0.2.1-rc.3` compatibility. No executable-code or load-range change; upgrading from `0.1.11` needs no migration. |
| `0.1.11` | `0.2.1-rc.2` (RC), `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Verifies the same code on DSH `0.2.1-rc.2`, where every package this plugin consumes is byte-identical to `0.2.1-alpha.5`. No logic change over `0.1.10`; upgrading needs no migration. |
| `0.1.10` | `0.2.1-alpha.5` (alpha), `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Verifies the same code on DSH `0.2.1-alpha.5`, where every package this plugin consumes is byte-identical to `0.2.1-alpha.4`. No logic change over `0.1.9`; upgrading needs no migration. |
| `0.1.9` | `0.2.1-alpha.4` (alpha), `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Verifies the same code on DSH `0.2.1-alpha.4` and moves the load range to the field that alpha.4 actually enforces, top-level `engines.dsh`. No logic change over `0.1.8`; upgrading needs no migration. |
| `0.1.8` | `0.2.1-alpha.3` (alpha), `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Verifies the same code on DSH `0.2.1-alpha.3` and names that tuple in the declared load range. No logic change over `0.1.7`; upgrading needs no migration. |
| `0.1.7` | `0.2.0-rc.2` (RC), `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Verifies the same code on DSH `0.2.0-rc.2` and adds that exact version to the declared load range. No logic change over `0.1.6`; upgrading needs no migration. |
| `0.1.6` | `0.2.0-rc.1` (RC), `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Verifies the same code on DSH `0.2.0-rc.1` and rewrites the declared load range so the plugin survives the `0.2.0` final release. No code change over `0.1.5`; upgrading needs no migration. |
| `0.1.5` | `0.1.7-rc.2` (latest 0.1.7 RC), `0.1.7-rc.1`, `0.1.7-alpha.2` | published | Confirms the same code runs unchanged on the second release candidate and declares it. No code change over `0.1.4`; upgrading needs no migration. |
| `0.1.4` | `0.1.7-rc.1` (RC), `0.1.7-alpha.2` | published | Confirms the `0.1.7` adaptation runs unchanged on the first release candidate and declares it. No code change over `0.1.3`. |
| `0.1.3` | `0.1.7-alpha.2` | published | Adapts to DSH 0.1.7: the Session id comes from the row's own `data-row-key` (fiber fallback kept), chips follow the Web-Animations row gliding `0.1.7` introduced, and the Host dependency is declared the way `0.1.7` resolves a linked plugin. |
| `0.1.2` | `0.1.6-alpha.2` | published | Fixes chips staying at their old coordinates for ~20s when a workspace is collapsed or expanded: a second `MutationObserver.observe()` on the same target had silently replaced the `childList` watch. |
| `0.1.1` | `0.1.6-alpha.2` | published | Documentation only: the packaged README no longer says "not published", and the market screenshots are declared. |
| `0.1.0` | `0.1.6-alpha.2` | published | First release: Session colour marks, Host-side storage, visible inside a phone's sidebar drawer |

**`0.1.27` raises the compatibility ceiling to `0.4.0`, so DSH `0.3.0-rc.5` and `0.4.0-alpha.1` load without another plugin release.** `0.3.0-rc.5` changes only `dsh-client-modules`' embedded release commit constant (`63fc956` → `2166715`). `0.4.0-alpha.1` ships eleven upgrade-guide sections — auxiliary models, Cordis associated service keys (`remote.<ns>` → `remote:<ns>`), `ctx.on` listener options, Workspace environments and dialogs, and more — but none reaches a surface this plugin uses: its `inject` lists only plain service names (`slots`, `locale`, `layout`, `webServer`, `connection`), it registers no Cordis listeners, and its two slots `conversation.session.header.utilities` and `shell.overlay` keep the same register options (the header entry is byte-identical; `shell.overlay` only gains unrelated occupants such as `EditProjectDialog`). `dsh-host-webserver` changes comments only; `dsh-client-ui-workspace` still renders `data-row-key="session:<id>"`, `role="treeitem"` and `aria-selected`; `dsh-client-ui-layout` still sets `data-sidebar-collapsed` and `data-sidebar-drawer`; `dsh-client-ui-slots` is unchanged; `dsh-client-modules`' client bundle and `dsh-client-locale` are unchanged; React is still 19.3.1. DSH's precheck is unchanged in semantics: top-level `engines.dsh` is evaluated alone with `{ includePrerelease: true }`.

**The claim is one open range whose ceiling is now `<0.4.0`.** `dsh.compatibility.dsh` and the last branch of `engines.dsh` and both DSH peer ranges become `>=0.1.7-alpha.2 <0.4.0` and `>=0.3.0-alpha.1 <0.4.0`; the per-release list stays retired. Under DSH's `{ includePrerelease: true }` precheck this admits every published DSH version from `0.1.7-alpha.2` up to but not including `0.4.0` — the whole `0.3` line, `0.3.1` and later `0.3.x` releases, and every `0.4.0` prerelease such as `0.4.0-alpha.1` — and refuses `0.4.0` itself and above. `0.4.0` is the boundary: `0.4.0-alpha.1` was refused by the old `<0.3.1` range (the running Host skipped the installed `0.1.26`), and is admitted by this one. Under node-semver's default rule the trailing `>=0.3.0-alpha.1 <0.4.0` branch admits all `0.3.0` prereleases and all `0.3.x` finals, but not a `0.4.0` prerelease (the tuple is not named with a prerelease); that stricter rule only affects pnpm's peer warning — DSH's precheck uses `includePrerelease`.

**What was verified on the installed `0.4.0-alpha.1` runtime, not inferred.** With `0.1.27`'s manifest, DSH's precheck (`semver.satisfies('0.4.0-alpha.1', engines.dsh, { includePrerelease: true })`) admits the plugin and refuses `0.4.0`; on the running Host the installed `0.1.26` is skipped because its ceiling is `<0.3.1`, so `/plugins/dsh-session-colors/marks` answers `404` until the new version is installed. The route/auth shape is unchanged (`webServer.register` is byte-identical apart from comments; `auth: 'required'` and the Peer third argument stay). No colour mark was written and no profile was modified.

Also from this DSH line: **Node.js `24.22.3+` (24.x) or `26.13.1+` is required** from `0.2.3-alpha.1`, because that is the first release whose bundled `undici` carries the November 2026 security fixes. Older DSH releases still run on Node 20, so the package's own `engines.node` stays `>=20` and the requirement above is documented rather than enforced here.

**`0.1.22` had already established that alpha.4's remaining client surface misses this plugin.** `AppFrame` now reserves a sidebar column only while a plugin occupies the `sidebar` slot (`sidebarOccupied`), and an open drawer keeps `transform: none` instead of an identity translate so fixed descendants are not clipped at the drawer edge — the chip layer portals onto `document.body`, positions itself from each row's own bounding rect and mirrors the outermost ancestor z-index, so neither change reaches it. The Session-row markup is unchanged (`data-row-key="session:<id>"`, `role="treeitem"`, `aria-selected`), as are the drawer attributes, the `.listArea` scroll container, both slots, the `__ModuleLoader__.load({id, factory})` contract, the locale `register`/`bind` API and the macOS `[data-window-drag-exclude]` rule; the `Rows`/`SidebarRoot` edits are handler refactors, `dsh-client-ui-slots` is source-identical, and `conversation.session.header.utilities` / `shell.overlay` merely gained a doc comment. Host-side, `dsh-host-webserver` is byte-identical apart from its version: `webServer.register` keeps `auth` and returns a disposer in the same exact-route shape, and `connection.requestRejection` is still absent, which `0.1.20` already handles both ways. On the running `0.2.3-alpha.4` Host, `GET /plugins/dsh-session-colors/marks` answers `401` while a sibling path under the same prefix answers `404`, which shows the two routes are registered and the auth fence is applied.

All 46 unit tests pass. The range guard pins `dsh.compatibility.dsh` to `>=0.1.7-alpha.2 <0.4.0`, rejects any return of the per-release list, requires every gating range to admit the whole band under DSH's `includePrerelease` rule — including `0.3.0-rc.5`, `0.3.1`, `0.3.5`, `0.4.0-alpha.1` and `0.4.0-rc.1` — while refusing `0.1.7-alpha.1`, `0.4.0`, `0.4.1` and `0.5.0`, and checks the default-rule admission of `0.3.0` prereleases and `0.3.x` finals for the peer ranges. This release **does not claim real GUI, mobile or cross-device visual acceptance**: this machine's Web service listens only on a LAN address and requires authentication, which this release does not bypass; the live check above is an unauthenticated route probe, no colour mark was written, no temporary server was started, DSH was not restarted, and no other plugin or the local profile was modified.

Registry check on 2026-12-24: DSH `latest` is `0.3.0-rc.4`, `next` is `0.3.0-rc.5`, and `alpha` is `0.4.0-alpha.1`. The installed runtime on this machine is `0.4.0-alpha.1`.

`0.1.9` moved that range to top-level `engines.dsh`, the field DSH `0.2.1-alpha.4`
made authoritative — it decides alone when present, and the marketplace reads the
same field. That relocation still stands and is unchanged here.
**Upgrading from `0.1.26` needs no migration.** On an older DSH — including
`0.1.6-alpha.2` — keep plugin **`0.1.2`**. Newer DSH releases are not
auto-declared compatible.

- **Supported DeepSeek Harness** is a single range, not a release list: `dsh.compatibility.dsh` in [`package.json`](package.json) states `>=0.1.7-alpha.2 <0.4.0`, and a test keeps both READMEs repeating that exact range and inside the ranges both `peerDependencies` and `engines.dsh` declare. Everything below `0.4.0` from `0.1.7-alpha.2` on is claimed compatible — the whole `0.3` line and the `0.4.0` prereleases; `0.4.0` and above are **not claimed**. A new `0.3.x` release or `0.4.0` prerelease therefore needs no new plugin release.
- `peerDependencies` declare `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || >=0.2.0 <0.3.0 || >=0.2.1-alpha.3 <0.3.0 || >=0.2.2-alpha.2 <0.3.0 || >=0.2.3-alpha.2 <0.3.0 || >=0.2.3-alpha.3 <0.3.0 || >=0.2.3-alpha.4 <0.3.0 || >=0.3.0-alpha.1 <0.4.0` for `dsh-client-ui-layout` and `dsh-client-ui-conversation`, and top-level `engines.dsh` declares the same range as the Host requirement. DSH evaluates it with `semver.satisfies(runtime, range, { includePrerelease: true })`, so prereleases participate and the band admits every published DSH release from `0.1.7-alpha.2` on, up to but not including `0.4.0` — including every `0.4.0` prerelease. The earlier alternatives keep node-semver's default rule — the one `pnpm` applies to peer ranges and `tests/docs.test.mjs` emulates — admitting each `0.1.7`–`0.2.3` prerelease tuple; the trailing `>=0.3.0-alpha.1 <0.4.0` branch names the `0.3.0` tuple, so every `0.3.0` prerelease and every `0.3.x` final are admitted without a new branch. Under that stricter rule a `0.4.0` prerelease is not admitted (only `includePrerelease` admits it); the tail is deliberately closed at `0.4.0`, not `0.5.0`: `0.4.0` itself is outside the claim.
- DSH evaluates those requirements at boot and **disables** a plugin row whose range is not satisfied, so a correct range is load-bearing rather than cosmetic. Since `0.2.1-alpha.4`, the boot precheck gives top-level `engines.dsh` priority over peer ranges (which is why `0.1.9` moved the range there). The declared DSH range covers every release below `0.4.0`, which is why this release needs no new branch for `0.3.0-rc.5`, `0.3.1`–`0.3.x` or `0.4.0-alpha.1` and future `0.4.0` prereleases.
- DSH 0.1.7-rc.2 added a real Session-row seat,
  `sidebar.session.row.leading` — a 16px cell before the title. The chip
  deliberately **stays on its own click-through layer**: that seat shares its cell
  with the status dot and is mounted **only while the row is idle** (a running,
  waiting or archived row renders no occupant), so a chip placed there would
  vanish exactly when it is most useful. See
  [Limitations](#limitations) and the design record.
- `@deepseek-ai/schemastery` is a **peer**, not a plain dependency: DSH 0.1.7
  resolves only a linked plugin's peer dependencies from the running
  installation, so a `link:` install of this directory would otherwise fail to
  import the Host half.
- DSH moving faster than this plugin does not break it: chips depend on DSH's row
  DOM (see [Limitations](#limitations)), so a large change to the row structure
  can at worst stop chips from appearing — it cannot block clicking.

## Cross-device and LAN

Storage goes through the plugin's **own** HTTP route
(`GET`/`POST /plugins/dsh-session-colors/marks`), persisted to one JSON file in
the profile's data directory. That is deliberate:

DSH's own user-settings service host-backs settings **only for loopback pages** —

```js
persistence = $host.isLoopback ? "host" : "memory"
```

— so a page opened over a LAN address or a tunnel gets a permanently unavailable
scope: it can neither read nor write. An own route is not subject to that rule,
which is exactly what makes a mark visible on every device. LAN forwarders
(`dsh-bridge`, `dsh-lan-proxy`, and friends) rewrite `Host`/`Origin` to loopback
and inject the auth cookie, so a request that arrives over the LAN still looks
like loopback to DSH and the route answers normally.

## Configuration

| Field | Type | Meaning |
| --- | --- | --- |
| `dataDir` | absolute path | Where `session-colors.json` is written. Without it, marks live in process memory only. |

A mark is one JSON document:

```json
{
  "version": 1,
  "marks": {
    "session-0698599a-…": { "h": 211.3, "s": 1, "v": 1, "a": 1 }
  }
}
```

Writes are **atomic** (temporary file, then rename). To drop a mark, use **Clear
mark** in the picker, or remove that line from the file.

## Troubleshooting

**The colour still is not visible on my phone.**
First check which build the device runs:

```js
document.querySelector('.dsh-sc-layer').dataset
// { dshScBuild, dshScStatus, dshScWritable, dshScMarks, dshScError }
```

If `dshScBuild` is not `host-routes+animated-rows+drag-exclude`, the device is running a
**cached client**: refresh the page (the browser half reloads on a refresh, no DSH
restart needed). If `dshScStatus` is not `ready`, the store cannot be read — see
the next item.

**The header control shows ⚠.**
That means the store cannot be reached: `dshScError` carries the reason and
`dshScWritable` says whether writes are possible. This happens when the Host route
was never registered (the profile did not load the plugin) or the data directory
is not writable. It is **not** the same as "this Session has no colour".

**A LAN page behaves differently.**
Since `0.1.0` this plugin behaves identically on LAN/tunnel pages and loopback
pages, because storage uses its own route. If you see the old "settings
unavailable" behaviour, check which version is installed.

**Chips are in the wrong place, or gone.**
The layer finds rows by ARIA role and reads the Session id from the row's
`data-row-key` (falling back to React internals). A large change to DSH's sidebar
structure can make it find nothing; chips then disappear, but **clicking is
unaffected** because the layer is click-through.

## Security boundaries

- A mark stores **only a Session id and a colour**. It never writes Session logs,
  titles, history, status, archive records, or Workspace membership.
- It **never creates, copies, moves, or reorders a Session**; a mark is not part
  of Session data.
- The chip layer **never accepts pointer events** and is clipped to the sidebar's
  scroll container: the worst case is a chip that does not appear.
- The Host route reuses DSH's own route authentication (`auth: 'required'`, or
  `connection.requestRejection` on releases before `0.2.3`), and writes add a
  same-origin check on top.
- The plugin registers no model Tool, spawns no subprocess, and only uses same-origin
  HTTP requests for marks; it contacts no third-party service.

## Limitations

- **Pre-existing limits.** Current search-result rows use `result.id`, which the fiber fallback does not recognise, so chips are not guaranteed there. Host disk-write errors can still fall back to memory without reporting the persistence failure; this patch does not fix these existing issues.

- **The chip depends on DSH's row DOM.** It reads rows by ARIA role and the
  Session id from the row's `data-row-key`, falling back to React internals. A
  future DSH release can stop chips from appearing; it cannot break clicking.
- **The chip is not a row occupant.** DSH 0.1.7-rc.2 declares a real
  `sidebar.session.row.leading` seat in the row's status-dot cell, and this plugin
  deliberately does **not** use it: that seat is mounted only while a row is idle,
  so a chip placed there would disappear for running, waiting and archived
  Sessions. The chip stays on its own click-through layer, which keeps it visible
  in every state and never covers the dot.
- **Marks are per DSH instance.** They live in one profile's data directory, so
  two independent DSH servers do not share them.
- **No permission model.** Anyone who can reach the Host's authenticated routes
  for this profile can read and write marks.
- **Colour only.** No labels, icons, or emoji.

## Uninstall

```sh
dsh plugin --profile <profile> remove @idoall/dsh-session-colors
```

Restart DSH and refresh the Web GUI. `session-colors.json` in the data directory
is not deleted for you; remove it yourself if you do not want it.

## Development

```sh
npm test        # 46 tests: bundle shape, store, route, cross-device, geometry, docs
```

The browser half is a hand-authored `__ModuleLoader__` bundle, which is the only
format the DSH client loader accepts for a package client half. It is written by
hand on purpose: there is no build step, so nothing can drift from the DSH
version it targets.

```
src/index.js       Host half: routes, the JSON store, auth fence
src/client.js      Browser half: picker, chip layer, the fetch-backed store
tests/             Unit tests for both halves, plus the doc-consistency checks
docs/              The design record (Chinese) and the README screenshots
demos/             A standalone HTML demo of the picker
```

Design decisions and measurements live in
[docs/plugin-design.zh.md](docs/plugin-design.zh.md) (the current part starts at
the 「会话颜色标记版」 section).

## License

[MIT](LICENSE)
