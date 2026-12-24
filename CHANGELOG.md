# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).


## [Unreleased]

## [0.1.27] - 2026-12-24

### Changed

- Widen the range-based compatibility ceiling from `<0.3.1` to `<0.4.0`:
  `dsh.compatibility.dsh` is `>=0.1.7-alpha.2 <0.4.0` and the last branch of
  `engines.dsh` and both DSH peer ranges is `>=0.3.0-alpha.1 <0.4.0`. The
  per-release list stays retired. Every `0.3.x` release and every `0.4.0`
  prerelease is now covered without a new plugin release.
- Under DSH's `{ includePrerelease: true }` precheck the range admits every
  published DSH version from `0.1.7-alpha.2` up to but not including `0.4.0`
  (including `0.3.0-rc.5`, `0.3.1`, `0.3.5`, `0.4.0-alpha.1`, `0.4.0-rc.1`)
  and refuses `0.4.0` itself and above. Under node-semver's default rule the
  trailing branch admits `0.3.0` prereleases and all `0.3.x` finals but not a
  `0.4.0` prerelease; that stricter rule only affects pnpm's peer warning.
- Record DSH `0.3.0-rc.5` and `0.4.0-alpha.1` compatibility, the releases npm's
  `next` and `alpha` tags carry on 2026-12-24 and the one the running Host
  was upgraded to; synchronise both READMEs, `tests/README.md`,
  `docs/RELEASING.md`, `AGENTS.md`, `docs/plugin-design.zh.md` and the
  bilingual Release notes to `0.1.27`.

### Verification and limits

- `0.3.0-rc.5` changes only `dsh-client-modules`' embedded release commit
  constant (`63fc956` → `2166715`); every other package this plugin uses is
  byte-identical apart from its version.
- `0.4.0-alpha.1` ships eleven upgrade-guide sections (auxiliary models, Cordis
  associated service keys `remote.<ns>` → `remote:<ns>`, `ctx.on` listener
  options, Workspace environments and dialogs, `workspace.json` v3, …), none of
  which reaches this plugin: its `inject` lists only plain service names and
  it registers no Cordis listeners. `dsh-host-webserver` changes comments only;
  the `conversation.session.header.utilities` slot catalogue entry is
  byte-identical; `shell.overlay` keeps its register options and only gains
  unrelated occupants; `dsh-client-ui-workspace` still renders
  `data-row-key="session:<id>"`, `role="treeitem"` and `aria-selected`
  (`Rows.module.css` byte-identical); `dsh-client-ui-layout` still sets
  `data-sidebar-collapsed` and `data-sidebar-drawer`; `dsh-client-ui-slots`,
  `dsh-client-modules`' client bundle and `dsh-client-locale` are unchanged;
  React is still 19.3.1.
- The installed `0.1.26` is skipped on the running `0.4.0-alpha.1` Host because
  its ceiling is `<0.3.1`, so `GET /plugins/dsh-session-colors/marks` answers
  `404`. `dsh-app-boot`'s precheck is unchanged: `engines.dsh` alone with
  `{ includePrerelease: true }`; with `0.1.27`'s manifest it admits
  `0.4.0-alpha.1` and refuses `0.4.0`.
- All 57 published DSH versions were checked against `engines.dsh` with the
  installed `semver` and `{ includePrerelease: true }`: every version from
  `0.1.7-alpha.2` on is admitted; only `0.1.7-alpha.1` and the 24 older
  versions are refused.
- `pnpm install --frozen-lockfile` passes locally after the lockfile's two peer
  specifiers were synchronised to `<0.4.0`.
- 46 unit tests pass; the range guard's assertions moved to the `<0.4.0`
  boundary (admit `0.3.0-rc.5`, `0.3.1`, `0.3.5`, `0.4.0-alpha.1`,
  `0.4.0-rc.1` under `includePrerelease`; refuse `0.4.0`, `0.4.1`, `0.5.0`).
- **No real GUI, mobile or cross-device visual acceptance was performed**: no
  colour mark was written, no temporary server was started, DSH was not
  restarted, and no other plugin or the local profile was modified.

## [0.1.26] - 2026-12-20

### Changed

- Replace the per-release verified list with one range-based compatibility
  claim: `dsh.compatibility.dsh` is now `>=0.1.7-alpha.2 <0.3.1` and the
  newest-first `dsh.compatibility.dshReleases` list of 23 versions is removed.
- Move the last branch of `engines.dsh` and both DSH peer ranges from
  `>=0.3.0-alpha.1 <0.4.0` to `>=0.3.0-alpha.1 <0.3.1`, so every 0.3.0
  prerelease and the 0.3.0 final are covered without a new plugin release.
  `0.3.1` is the boundary and is refused by both semver rules; a `0.3.1-rc.*`
  is numerically below it and DSH's `includePrerelease` precheck admits it.
  Under DSH's own rule the range admits every published DSH version from
  `0.1.7-alpha.2` on and refuses `0.1.7-alpha.1` and older.
- Record DSH `0.3.0-rc.3` and `0.3.0-rc.4` compatibility, the releases npm's
  `latest` and `next` tags carry on 2026-12-20 and the one the running Host
  was upgraded to; synchronise both READMEs, `tests/README.md`,
  `docs/RELEASING.md` and the bilingual Release notes to `0.1.26`.

### Verification and limits

- `0.3.0-rc.3` and `0.3.0-rc.4` ship no upgrade-guide entries of their own (the
  installed package's `docs/upgrade-guide` still ends at `v0.3.0-rc.2`), so
  the delta was measured directly between the npm releases, step by step.
  Across `rc.2 → rc.3 → rc.4`, `dsh-host-webserver`,
  `dsh-package-manifest`, `dsh-client-ui-layout`, `dsh-client-ui-conversation`,
  `dsh-client-ui-workspace`, `dsh-client-ui-react` and `dsh-web` are
  byte-identical apart from their `package.json` version;
  `dsh-client-modules` only changes its embedded release commit constant
  (`7196f87` → `4dc8703` → `63fc956`); `dsh-cordis-client-runner` only
  changes its generated slot catalogue — `conversation.session.header.utilities`
  and `shell.overlay` are untouched, and the added `app-cast.overlay` slot and
  a `cua` composer occupant are unrelated to this plugin.
- The React runtime is still 19.3.1, which the declared `react` peer admits.
- On the running `0.3.0-rc.4` Host the composed profile tree still prints this
  plugin's entry with its `dataDir` and skips nothing; `GET
  /plugins/dsh-session-colors/marks` answers `401` while a sibling path under
  the same prefix answers `404`.
- All 55 published DSH versions were checked against `engines.dsh` with the
  installed `semver` and `{ includePrerelease: true }`: every version from
  `0.1.7-alpha.2` on is admitted; only `0.1.7-alpha.1` and older are refused.
- 46 unit tests pass. Four per-release tests are removed and a range guard
  replaces them: it pins `dsh.compatibility.dsh`, rejects any return of the
  per-release list, requires every gating range to admit the whole band under
  `includePrerelease` while refusing `0.1.7-alpha.1`, `0.3.1` and `0.4.0`,
  and checks the default-rule admission of future `0.3.0` prereleases for the
  peer ranges.
- **No real GUI, mobile or cross-device visual acceptance was performed**: the
  live check is an unauthenticated route probe, no colour mark was written, no
  temporary server was started, DSH was not restarted, and no other plugin or
  the local profile was modified.

## [0.1.25] - 2026-12-14

### Changed

- Record DSH `0.3.0-rc.2` compatibility, the release npm's `latest` and
  `next` tags both carry and the one the running Host was upgraded to,
  retaining the 22 previously verified releases; synchronise both READMEs,
  `tests/README.md` and the bilingual Release notes to `0.1.25`.
- No load-range change: `>=0.3.0-alpha.1 <0.4.0` already names the `0.3.0`
  tuple, so it admits `0.3.0-rc.2` under node-semver's default rule as well as
  under DSH's `includePrerelease` precheck. Executable code, the declared
  ranges, the storage format and the routes are unchanged.
- Update DSH channels on 2026-12-14: `latest` and `next` are both
  `0.3.0-rc.2`, and `alpha` is `0.3.0-alpha.1`.

### Verification and limits

- `0.3.0-rc.2` is the follow-up to the Computer-use bundle retirement: its
  only upgrade-guide section (`v0.3.0-rc.2/cua-native-cleanup`) tells a
  source-checkout builder to delete stale CUA build output so `make clean`
  stops aborting. Nothing in it reaches this plugin, and the delta was still
  measured directly between the two npm releases, package by package:
  `dsh-host-webserver`, `dsh-package-manifest`, `dsh-client-ui-layout`,
  `dsh-client-ui-conversation`, `dsh-client-ui-workspace`,
  `dsh-client-ui-react` and `dsh-web` are byte-identical apart from their
  `package.json` version; `dsh-client-modules` changes one doc comment and its
  embedded release commit constant; `dsh-cordis-client-runner` changes only
  the generated slot catalogue — `conversation.session.header.utilities` and
  `shell.overlay` are untouched, and the added `plugins.item.control` slot
  belongs to the built-in Computer-use settings card.
- The React runtime is still 19.3.1, which the declared `react` peer admits.
- On the running `0.3.0-rc.2` Host the plugin row is composed with its
  `dataDir` and is not skipped, while the same boot refuses
  `@deepseek-ai/dsh-feishu` and `dsh-cost-meter` because their `engines.dsh`
  enumerates versions instead of naming a tuple; `GET
  /plugins/dsh-session-colors/marks` answers `401` while a sibling path under
  the same prefix answers `404`.
- 50 unit tests pass, two of them new: one pins `0.3.0-rc.2` as verified and
  checks `engines.dsh`, both DSH peers and the React peer admit it, and walks
  the whole verified list to require it to stay newest-first; the other
  requires the declared DSH range to stay open-ended — it must admit
  `0.3.0-rc.3`, `0.3.0` and `0.3.1` without a new release and still refuse
  `0.4.0`.
- **No real GUI, mobile or cross-device visual acceptance was performed**: the
  live check is an unauthenticated route probe, no colour mark was written, no
  temporary server was started, DSH was not restarted, and no other plugin or
  the local profile was modified.

## [0.1.24] - 2026-12-12

### Changed

- Record DSH `0.3.0-rc.1` compatibility, the release npm's `next` tag
  carries and the one the running Host was upgraded to, retaining the 21
  previously verified releases; synchronise both READMEs, `tests/README.md`
  and the bilingual Release notes to `0.1.24`.
- No load-range change: `>=0.3.0-alpha.1 <0.4.0` already names the `0.3.0`
  tuple, so it admits `0.3.0-rc.1` under node-semver's default rule as well as
  under DSH's `includePrerelease` precheck. Executable code, the declared
  ranges, the storage format and the routes are unchanged.
- Update DSH channels on 2026-12-12: `next` is `0.3.0-rc.1`, `alpha` is
  `0.3.0-alpha.1`, and `latest` remains `0.2.2-rc.5`.

### Verification and limits

- `0.3.0-rc.1` ships no upgrade-guide section of its own (the installed
  package's `docs/upgrade-guide` still ends at `v0.3.0-alpha.1`, whose single
  entry removes the rewind client), so the delta was measured directly between
  the two npm releases, package by package: `dsh-client-ui-layout`,
  `dsh-client-ui-conversation` and `dsh-web` differ only in their
  `package.json` version; `dsh-client-ui-workspace`'s client bundle is
  byte-identical, so Session rows still carry `data-row-key="session:<id>"`;
  `dsh-client-modules` changes only its release commit constant;
  `dsh-cordis-client-runner` changes only the generated slot catalogue —
  `conversation.session.header.utilities` is byte-identical, `shell.overlay`
  loses the removed rewind overlay as an occupant, and one unrelated
  `conversation.session.panel.activity.item.actions` slot is added.
- The React runtime is still 19.3.1, which the declared `react` peer admits.
- On the running `0.3.0-rc.1` Host the plugin row is active, the boot log
  refuses only `dsh-cost-meter` and `browser-use-playwright-mcp`, the composed
  profile tree still carries the entry with its `dataDir`, and
  `GET /plugins/dsh-session-colors/marks` answers `401` while a sibling path
  under the same prefix answers `404`.
- 48 unit tests pass, one of them new: it pins `0.3.0-rc.1` as verified,
  checks `engines.dsh`, both DSH peers and the React peer admit it, and walks
  the whole verified list to require it to stay newest-first.
- **No real GUI, mobile or cross-device visual acceptance was performed**: the
  live check is an unauthenticated route probe, no colour mark was written, no
  temporary server was started, DSH was not restarted, and no other plugin or
  the local profile was modified.

## [0.1.23] - 2026-12-12

### Changed

- Record DSH `0.3.0-alpha.1` compatibility, the release npm's `alpha` tag has
  carried since 2026-12-12, retaining the 20 previously verified releases;
  synchronise both READMEs, `tests/README.md` and the bilingual Release notes
  to `0.1.23`.
- Add `>=0.3.0-alpha.1 <0.4.0` to `engines.dsh` and both DSH peer ranges, so
  the declared load range changes while executable code does not.
- Update DSH channels on 2026-12-12: `alpha` is `0.3.0-alpha.1`, while `latest`
  and `next` remain `0.2.2-rc.5`.

### Verification and limits

- `0.3.0-alpha.1` is the release immediately after `0.2.3-alpha.4` (npm lists
  nothing between them), so the newest shipped guide section, `v0.2.3-alpha.4`,
  is the delta this plugin had to survive. None of its 22 entries reaches a
  surface this plugin uses: agent-creation registry and launcher identities,
  app-cast frame rate, Computer Use windows, `dsh-agent-loop` declarative
  config, the DeepSeek chat import bundle, the `exec-host` rename and its SSH
  settings, Forge failures and viewer lists, the pi-ai 1.9 catalogue,
  projection cache/publication/stopped units, PTC bootstrap protocol 6, array
  Session data, registered Session state in `ctx.sessionData`, Session panel
  activities, subagent providers, unrecorded Session presets and the
  working-directory context plugin.
- Every surface this plugin uses was re-checked on the installed
  `0.3.0-alpha.1`: both slots and their kinds, the session-scoped `sessionId`
  prop, `ctx.slots.inject` / `register` (including the list `label`), the
  `@deepseek-ai/dsh-client-ui-react` row still providing `react`,
  `react-dom`, `react-dom/client` and `react/jsx-runtime` (React 19), Session
  rows still carrying `data-row-key="session:<id>"` / `role="treeitem"` /
  `aria-selected`, `[data-window-drag-exclude]` still set by shipped rows,
  `manifestVersion` still 1, the `__ModuleLoader__.load({id, factory})`
  contract, and `dsh-host-webserver` still taking
  `webServer.register({ kind, path, handler, auth })` with the admitted Peer as
  the handler's third argument while `connection.requestRejection` stays
  absent.
- Loading was never blocked: DSH checks `engines.dsh` with
  `{ includePrerelease: true }`, which already admitted `0.3.0-alpha.1` through
  `>=0.2.3-alpha.4 <0.3.0`. The stale part was the declaration — under
  node-semver's default rule, which this suite and `pnpm` use, a `0.3.0`
  prerelease needs a comparator spelling that tuple, which is why this release
  adds one, exactly as every earlier alpha got its own branch.
- On the running `0.3.0-alpha.1` Host, `GET /plugins/dsh-session-colors/marks`
  answers `401` and a sibling path under the same prefix answers `404`,
  showing the routes are registered and the auth fence is applied.
- 47 unit tests pass, one of them new: it pins `0.3.0-alpha.1` as verified,
  checks `engines.dsh`, both DSH peers and the React peer admit it, and
  requires the verified list's first entry to be the newest release.
- **Not accepted**: real GUI, mobile or cross-device visual verification. The
  live check is an unauthenticated route probe; no mark was written, no
  temporary server started, DSH was not restarted, and no other plugin or the
  local profile was modified.
## [0.1.22] - 2026-12-06

### Changed

- Record DSH `0.2.3-alpha.4` compatibility, retaining the 19 previously
  verified releases; synchronise both READMEs and bilingual Release notes to
  `0.1.22`.
- Add `>=0.2.3-alpha.4 <0.3.0` to `engines.dsh` and both DSH peer ranges, so
  the declared load range changes while executable code does not.
- Update DSH channels on 2026-12-06: `alpha` is `0.2.3-alpha.4`, while `latest`
  and `next` remain `0.2.2-rc.5`.

### Verification and limits

- DSH `0.2.3-alpha.4` moves React, React DOM, `react-dom/client`,
  `react/jsx-runtime` and `@tanstack/react-virtual` out of the shell's static
  module table into a provider row (`@deepseek-ai/dsh-client-ui-react`, an
  `immediately` row using `provides`). The runtime stays React 19.3.1 and a
  bundle's `require('react')` / `require('react-dom')` resolves the same
  modules, so the browser half needs no change.
- alpha.4's other client changes miss this plugin's registrations: `AppFrame`
  gates the sidebar column on `sidebarOccupied` and keeps an open drawer at
  `transform: none` (the chip layer portals to `document.body`, positions from
  row rects and mirrors the outermost ancestor z-index); the `Rows` /
  `SidebarRoot` edits are handler refactors; `ui-slots` is source-identical;
  both slots gained only a doc comment; Session rows still carry
  `data-row-key="session:<id>"` and the drawer attributes are unchanged.
- `dsh-host-webserver` is byte-identical apart from its version; `auth` and the
  `(req, res, peer)` handler shape are unchanged. On the running alpha.4 Host,
  the marks route answers `401` while a sibling path under the same prefix
  answers `404`.
- All 46 unit tests pass, including a new one that pins `0.2.3-alpha.4` as
  verified and checks that `engines.dsh`, both DSH peers and the React peer
  admit it.
- No real GUI, mobile or cross-device visual acceptance is claimed; the live
  check was an unauthenticated route probe. No marks were written, no temporary
  server was started, DSH was not restarted, and no other plugin or profile was
  touched.

## [0.1.21] - 2026-11-29

### Changed

- Record DSH `0.2.3-alpha.3` compatibility, retaining the 18 previously verified
  releases; synchronise both READMEs and bilingual Release notes to `0.1.21`.
- Widen `peerDependencies.react` from `^18.2.0` to `>=18.2.0 <20.0.0`, because
  DSH `0.2.3-alpha.3` runs the client on React 19.3 and an 18-only peer is unmet
  there. `devDependencies.react` follows the newest runtime as `^19.3.1`.
  Executable code, storage format and route paths are unchanged; no migration
  from `0.1.20` is needed.
- Add `>=0.2.3-alpha.3 <0.3.0` to `engines.dsh` and both DSH peer ranges, so the
  declared load range changes while nothing else does.
- Update DSH channels on 2026-11-29: `alpha` is `0.2.3-alpha.3`, while `latest`
  and `next` remain `0.2.2-rc.5`.

### Verification and limits

- alpha.3's client change is React 19.3. The browser half only uses
  `createElement`, hooks React 19 keeps, and `react-dom`'s `createPortal`; it
  bundles no React copy and uses none of the removed APIs (`ReactDOM.render`,
  `findDOMNode`, `unmountComponentAtNode`, `react-dom/test-utils`, string refs,
  `defaultProps`, `propTypes`). A new static test keeps it that way.
- The rest of alpha.3's client surface moves do not touch this plugin's
  registrations: `[data-slot-item]` roots now wrap list, factory and hoc output
  (rows are still found by `data-row-key` and ARIA role), `useTheme` and the
  responsive hooks are standard props the plugin forwards rather than builds,
  the Session panel indicator is drawn by its owning plugin (that slot is
  unused here), and `ui-slots` / `ui-primitives` / `ui-dockkit` became dynamic
  `immediately` packages this plugin never imports.
- Both slots, the Session-row markup, the drawer attributes, the `.listArea`
  scroll container, the module-loader contract, the locale API and the macOS
  `[data-window-drag-exclude]` rule are unchanged in alpha.3;
  `dsh-host-webserver` is byte-identical apart from its version, `auth` is
  retained, and `connection.requestRejection` is still absent.
- All 45 unit tests pass, including two new ones: the React 19 API guard and the
  React peer check that admits 18.x and 19.3 and rejects 17.
- No real GUI, mobile or cross-device visual acceptance is claimed, and the build
  was not exercised on a live `0.2.3-alpha.3` profile (that needs an install and
  a restart). No real marks were written, no temporary server was started, DSH
  was not restarted, and no other plugin or profile was touched.

## [0.1.20] - 2026-11-23

### Fixed

- Host-route authentication on DSH `0.2.3`. That release moved authentication
  into the route declaration (`webServer.register({ auth })`, defaulting to
  `required`) and removed `connection.requestRejection`. The previous Host half
  called the removed method unconditionally; the throw landed in the "a fence
  that cannot answer must not become an open door" catch, which answered `403` to
  every authenticated request, so sidebar chips stopped appearing and the picker
  could neither read nor save a colour. Both routes now declare
  `auth: 'required'`, the per-request fence is used only where that method still
  exists, and a request arriving without an admitted Peer is refused with `401`.

### Changed

- Record DSH `0.2.3-alpha.2` compatibility, retaining 17 previous verified
  releases; synchronise both READMEs and bilingual Release notes to `0.1.20`.
- Add `>=0.2.3-alpha.2 <0.3.0` to `engines.dsh` and both DSH peer ranges, so the
  declared load range changes. Storage format, route paths and data format do not;
  no migration from `0.1.19` is needed.
- Document DSH `0.2.3-alpha.1`'s Node.js floor (`24.22.3+` in the 24.x line, or
  `26.13.1+`). The package's own `engines.node` stays `>=20`, because older DSH
  releases still run there.
- Correct both READMEs' description of the load range: DSH evaluates it with
  `includePrerelease: true`, so prereleases participate and the range is wider
  than the verified list. The stricter rule in `tests/docs.test.mjs` is the
  repository's own self-check, not DSH's.
- Update DSH channels on 2026-11-23: `alpha` is `0.2.3-alpha.2`, while `latest`
  and `next` remain `0.2.2-rc.5`.

### Verification and limits

- Client-side contracts are unchanged between `0.2.2-rc.5` and `0.2.3-alpha.2`:
  both slots still declared, Session rows still `data-row-key="session:<id>"` +
  `role="treeitem"` + `aria-selected`, list still scrolls inside `.listArea`, the
  drawer attributes are still watched, the hand-authored bundle contract and
  locale API are untouched, `react-dom` is still a shell static module. The shell
  `dist` was rebuilt, but the macOS drag rules are identical and still include
  `[data-window-drag-exclude]`.
- Host side: `webServer.register` still returns a disposer with the same
  exact-route shape plus `auth`; `connection.requestRejection` is gone.
- All 43 unit tests pass, including three new ones covering both authentication
  shapes (platform: 200 with Peer, 401 without; connection: 403 on refuse/throw,
  200 on admit).
- No real GUI, mobile or cross-device visual acceptance is claimed, and the fix
  was not exercised on a live `0.2.3` profile (that needs an install and a
  restart). No real marks were written, no temporary server was started, DSH was
  not restarted, and no other plugin or profile was touched.

## [0.1.19] - 2026-11-21

### Changed

- Record DSH `0.2.2-rc.5` compatibility, retaining 16 previous verified releases;
  synchronise both READMEs and bilingual Release notes to `0.1.19`.
- No executable-code, storage-format or load-range changes. The build marker
  stays `host-routes+animated-rows+drag-exclude`; no migration is required from
  `0.1.18`.
- Update DSH channels on 2026-11-21: `latest` and `next` are both `0.2.2-rc.5`,
  and `alpha` is `0.2.2-alpha.3`. This is the first verified release candidate
  that is also the default install target.

### Verification and limits

- rc.5's only upgrade-guide entry removes the fixed search provider from the
  shipped composition, so DeepSeek model routes use legacy Messages search. It
  changes `dsh-web`'s provider selection and the Web search settings menu; this
  plugin registers no search or fetch provider, never touches `ctx.web`, and
  injects only `webServer` and `connection` (both byte-identical to rc.4).
- Byte-identical `lib` artifacts between rc.4 and rc.5: `dsh-client-ui-layout`,
  `dsh-client-ui-conversation`, `dsh-client-ui-workspace`, `dsh-client-ui-sidebar`
  (including Session-row markup), `dsh-base`, `dsh-client-locale`,
  `dsh-host-webserver` and `dsh-client-connection`. `dsh-client-modules/lib/index.js`
  and `dsh-client-ui-sidebar/lib/client.js` differ only in embedded build identity
  (`rc.4-70005a5` → `rc.5-3f85d88`). The web shell's `dist` assets are
  byte-identical, so the macOS window-drag CSS stays as `0.1.17` adapted it.
- Live inspection of the installed rc.5 client: `session-color-mark` active in
  `conversation.session.header.utilities` and `session-color-chips` active in
  `shell.overlay` (order 100).
- All 40 unit tests pass. `engines.dsh` and both DSH peer ranges already admit
  rc.5 through `>=0.2.2-alpha.2 <0.3.0`, and still reject `0.2.3-alpha.1` and
  `0.3.0`; no widening was needed.
- No real GUI, mobile or cross-device visual acceptance is claimed. No real marks
  were written, no temporary server was started, and DSH was not restarted. No
  other plugin or profile was touched.

## [0.1.18] - 2026-11-18

### Changed

- Record DSH `0.2.2-rc.4` compatibility, retaining 15 previous verified releases;
  synchronise both READMEs and bilingual Release notes to `0.1.18`.
- No executable-code, storage-format or load-range changes. The build marker
  stays `host-routes+animated-rows+drag-exclude`; no migration is required from
  `0.1.17`.
- Update DSH channels on 2026-11-18: `next` is `0.2.2-rc.4`, `latest` is
  `0.2.2-rc.1`, and `alpha` is `0.2.2-alpha.3`.

### Verification and limits

- rc.4's only upgrade-guide entry moves the DeepSeek streamed content refusal
  code from `MALFORMED_RESPONSE` to `CONTENT_REFUSED`. It applies to code that
  classifies LLM error finishes or `turn/end` errors; this plugin handles no LLM
  errors and references neither code.
- Every consumed package is unchanged between rc.3 and rc.4: `dsh-client-ui-layout`,
  `dsh-client-ui-conversation`, `dsh-client-ui-workspace`, `dsh-client-ui-sidebar`,
  `dsh-host-webserver`, the `dsh-client-connection` Host half, `dsh-base` and
  `dsh-web` have byte-identical `lib` artifacts. `dsh-client-modules/lib/index.js`
  and `dsh-client-ui-sidebar/lib/client.js` differ only in their embedded build
  identity (`rc.3-6b729fe` → `rc.4-70005a5`). The web shell's `dist` assets are
  byte-identical, so the macOS window-drag CSS stays as `0.1.17` adapted it.
- Live inspection of the installed rc.4 client: `session-color-mark` active in
  `conversation.session.header.utilities` (order 40) and `session-color-chips`
  active in `shell.overlay` (order 100).
- All 40 unit tests pass. `engines.dsh` and both DSH peer ranges already admit
  rc.4 through `>=0.2.2-alpha.2 <0.3.0`; no widening was needed.
- No real GUI, mobile or cross-device visual acceptance is claimed. No real marks
  were written, no temporary server was started, and DSH was not restarted. No
  other plugin or profile was touched.

## [0.1.17] - 2026-11-14

### Added

- Declare the picker panel's own macOS Desktop window region with
  `data-window-drag-exclude`. DSH `0.2.2-rc.1` narrowed the automatic `no-drag`
  exclusion from "any matching control or ARIA role" to interactive elements
  inside a `data-window-drag` row. The panel is a fixed overlay mounted inside
  the conversation header, which is such a row, and its saturation, hue and alpha
  surfaces are `role="presentation"` divs outside DSH's control list; a drag on
  them would move the window instead of picking a colour when the panel is
  clamped over the header. The exclusion applies only under
  `html[data-platform=darwin]`; Web and Windows are untouched.
- Record DSH `0.2.2-rc.3` compatibility, retaining 14 previous verified releases;
  synchronise both READMEs and bilingual Release notes to `0.1.17`.

### Changed

- Build marker is now `host-routes+animated-rows+drag-exclude`, so a device still
  running the previous client is identifiable from a DOM dump.
- No storage-format, Host-half or load-range changes: `engines.dsh` and both DSH
  peer ranges already admit `0.2.2-rc.3` through `>=0.2.2-alpha.2 <0.3.0`. No
  migration is required from `0.1.16`.
- Update DSH channels on 2026-11-14: `next` is `0.2.2-rc.3`, `latest` is
  `0.2.2-rc.1`, and `alpha` is `0.2.2-alpha.3`.

### Verification and limits

- Compared every package this plugin consumes across `0.2.2-rc.1` and
  `0.2.2-rc.3`: `dsh-host-webserver` (exact-route `register`), the
  `dsh-client-connection` Host half (`requestRejection`), locale `register`/`bind`,
  the module loader's hand-authored bundle contract and `dsh.client` fields, the
  `conversation.session.header.utilities` and `shell.overlay` slot declarations,
  and Session-row identity in `dsh-client-ui-workspace` are unchanged. The list's
  scroll owner moved to the `.listArea` wrapper, which is still an ancestor of the
  rows, so chip clipping and scroll tracking keep working.
- Live inspection of the installed rc.3 client: `session-color-mark` active in
  `conversation.session.header.utilities` (order 40) and `session-color-chips`
  active in `shell.overlay` (order 100).
- All 40 unit tests pass, including the new window-region test. No real macOS
  Desktop drag acceptance, and no fresh real GUI, mobile or cross-device visual
  acceptance is claimed. No real marks were written, no temporary server was
  started, and DSH was not restarted.
- Existing search-result identity fallback and silent disk-write fallback limits
  remain. No other plugin or profile was touched.

## [0.1.16] - 2026-11-04

### Changed

- Record DSH `0.2.2-rc.1` compatibility, retaining 13 previous verified releases;
  synchronise both READMEs and bilingual Release notes to `0.1.16`.
- No executable-code, storage-format or load-range changes. Retain the native
  drawer fix from `0.1.15`; no migration is required.
- Update DSH channels: `next` is `0.2.2-rc.1`, `alpha` is `0.2.2-alpha.3`, and
  `latest` is `0.2.1-rc.5` on 2026-11-04. rc.5 is not newly declared verified.
- Installed schemastery `3.19.0` satisfies `^3.18.2`; the previous prerelease
  peer mismatch no longer applies to this installation.

### Verification and limits

- Official alpha.3 / rc.1 relevant Host and Client `lib` artifacts are identical,
  except client-modules' embedded build commit. Available installed artifacts
  match the registry; primitives are shell-supplied rather than standalone lib
  files in this installation.
- All 39 unit tests pass, plus Config/apply/mock in-memory GET using installed
  schemastery. No real marks are written.
- Host inspection confirms route/auth contracts; Client inspection confirms
  active `session-color-chips` in `shell.overlay`, but no available header
  utilities tree. No fresh real GUI/mobile/cross-device visual acceptance claimed.
- Existing search-result fallback and silent disk-write fallback limits remain.
  No other plugin, profile deployment, temporary server or DSH restart involved.

## [0.1.15] - 2026-11-03

### Fixed

- Follow DSH `0.2.2-alpha.3` native sidebar drawer attributes
  (`data-sidebar-collapsed`, `data-sidebar-drawer`, `data-sidebar-instant`).
  Retained rows can move without child mutations or transition events when
  reduced motion or instant close is used; chips now remeasure promptly.
  Keep the existing bounded animation tracking and click-through overlay.

### Changed

- Record alpha.3 compatibility, retaining the 12 previously assessed releases;
  synchronise both READMEs and bilingual Release notes to `0.1.15`.
- Correct stale source comments, test documentation and npm channel descriptions.
  DSH `alpha` is `0.2.2-alpha.3`; `latest` / `next` are `0.2.1-rc.5` as of
  2026-11-03. rc.5 was not the installed runtime and is not newly declared verified.
- Host code, storage format and DSH load range remain unchanged; no migration.

### Verification and limits

- Compare official alpha.2 / alpha.3 artifacts and review installed contracts.
  Host route registration/authentication, module loading, locale, target slots
  and ordinary Session-row identities remain compatible.
- All 39 unit tests pass. The new no-transition drawer regression fails on the
  old implementation and passes after the fix.
- Browser access to the existing GUI returned HTTP 401; Client inspection did not
  supply a usable slot tree. No fresh real GUI/mobile/cross-device acceptance is
  claimed, no temporary server was started, and no real marks were changed.
- Existing limits remain: search-result `result.id` is not recognised by the
  fiber fallback; disk-write failures may silently fall back to memory. Installed
  schemastery `3.18.6-alpha.2` exposes the needed API but does not satisfy the
  existing `^3.18.2` default prerelease peer rule. Dependencies are unchanged.

## [0.1.14] - 2026-10-28

### Changed

- Record DSH `0.2.2-alpha.2` compatibility, retaining all eleven previously
  verified versions. Update both READMEs and the bilingual release notes to
  plugin `0.1.14`.
- Add the `0.2.2` prerelease tuple (`>=0.2.2-alpha.2 <0.3.0`) to `engines.dsh`
  and to both consumed peer ranges. DSH's `includePrerelease` precheck already
  admitted the installed alpha under the old range, but node-semver's default rule
  admits a prerelease only through a comparator naming the same
  `major.minor.patch`, so the declaration now matches the verified release.
- No executable-code change.

### Verification and limits

- Official `0.2.1-rc.4` artifacts were compared with the installed
  `0.2.2-alpha.2` artifacts for every package this plugin consumes.
  `dsh-host-webserver` keeps `kind`/`path`/`handler` routes and only adds the
  optional Fetch-resource form and `readResource`; `dsh-client-connection` keeps
  `requestRejection` and only adds an optional `resolveAsset` hook;
  `dsh-client-modules` keeps `window.__ModuleLoader__.load({ id, factory })` and
  the shell seeds, adding `require.asset` and package-asset routes;
  `dsh-web-frontend` changes only hashed asset names and PWA icons, keeping the
  `__ModuleLoader__` facade and the `react`/`react-dom` seeds.
- `dsh-client-ui-layout` changes only its locale dictionaries, so the
  `shell.overlay` declaration and props are unchanged. In
  `dsh-client-ui-conversation`, `conversation.session.header.utilities` and its
  owner props are unchanged. In `dsh-client-ui-workspace`, Session rows keep
  `data-row-key="session:<id>"`, `role="treeitem"`, `aria-selected` and the 32 px
  height; `AnimatedRows` moved into the shell-seeded
  `@deepseek-ai/dsh-client-ui-primitives` module with the same `rowKeys` and
  Web-Animations behaviour, and its exit clones still drop `data-row-key`. The new
  `sidebar.session.row.trailing` seat and the access hooks are additive.
  `dsh-client-locale` still requires only the `zh`/`en` baseline; six new locales
  are optional and this plugin deliberately falls back to English for them.
- A disposable profile (a fresh `DSH_HOME`, never the user's) installed the
  `0.1.14` tarball and booted `dsh web` on `0.2.2-alpha.2` on a spare port with no
  compatibility denial: the marks route answered `200` for an authenticated `GET`,
  round-tripped a `POST`ed mark, and the boot graph carried
  `@idoall/dsh-session-colors` with its own revisioned client bundle. The
  throwaway profile and its server were removed afterwards; the user's profile,
  running service and other workspaces' plugins were not touched.
- The 38 existing unit tests pass. The header control's rendered appearance was
  not inspected in a real browser, so no fresh visual result is claimed. Existing
  DOM/fiber dependence and silent persistence-write failures remain pre-existing
  limitations, not regressions identified in this upgrade.

## [0.1.13] - 2026-10-27

### Changed

- Record DSH `0.2.1-rc.4` compatibility, retaining all ten previously verified
  versions. Update both READMEs and bilingual release notes to plugin `0.1.13`.
- No executable-code or load-range change. The installed rc.4 precheck accepts
  the manifest under the existing top-level `engines.dsh` range; both default
  semver and `includePrerelease` admit it.

### Verification and limits

- Official `0.2.1-rc.3` artifacts were compared with the installed `0.2.1-rc.4`
  artifacts for every package this plugin consumes. The DSH CLI's `lib/` — the
  manifest and load-range gate — is byte-identical; `dsh-host-webserver`,
  `dsh-client-connection`, `dsh-client-ui-layout`, `dsh-client-ui-workspace`,
  `dsh-client-ui-renderer` (the `slots`, `locale` and `layout` services) and
  `dsh-web-app` differ only in `package.json`; `dsh-client-modules` differs only in
  its recorded commit hash and version. Both target slot declarations
  (`conversation.session.header.utilities`, `shell.overlay`) are unchanged. The
  conversation and sidebar Client bundles do carry real changes (a View-tab
  tooltip and the sidebar build string), so this is not a claim that all DSH
  artifacts are byte-identical.
- A disposable profile (a fresh `DSH_HOME`, never the user's) installed the
  `0.1.13` tarball and booted `dsh web` on `0.2.1-rc.4` on a spare port with no
  compatibility denial: the marks route answered `200` for an authenticated `GET`,
  round-tripped a `POST`ed mark, and the browser half was served at its revisioned
  boot URL (52 732 bytes) in the `__ModuleLoader__` format. The throwaway profile
  and its server were removed afterwards; the user's profile, running service and
  other workspaces' plugins were not touched.
- Live Host inspection confirms the plugin is mounted under rc.4 and its own
  authenticated route answers 401 to an unauthenticated request. No real marks,
  Sessions, profile configuration or other plugins were modified.
- The 38 existing unit tests pass. The header control's rendered appearance was
  not inspected in a real browser, so no fresh visual result is claimed. Existing
  DOM/fiber dependence and silent persistence-write failures remain pre-existing
  limitations, not regressions identified in this upgrade.
- Release verification includes extracting the published npm tarball and comparing
  its file set against the release tag, including both READMEs, the manifest,
  source and CHANGELOG.

## [0.1.12] - 2026-10-23

### Changed

- Record DSH `0.2.1-rc.3` compatibility, retaining all nine previously verified
  versions. Update both READMEs and bilingual release notes to plugin `0.1.12`.
- Strengthen documentation tests to require the banner, current-release paragraph
  and unique npm-latest matrix row to agree with the manifest's current versions.
- No executable-code or load-range change. The installed rc.3 precheck accepts
  the manifest under the existing top-level `engines.dsh` range; both default
  semver and `includePrerelease` admit it.

### Verification and limits

- Live Host inspection confirms the plugin is mounted and its exact-route and
  connection-auth contracts remain compatible. An unauthenticated marks request
  returns 401; an unregistered sibling route returns 404. No real marks, Sessions,
  profile configuration or other plugins were modified.
- Official rc.2 artifacts were compared with installed rc.3 artifacts. The
  consumed Host webserver/connection contracts and the target Client slot
  declarations remain compatible. DSH does contain navigation, draft and message
  expansion changes: this is not a claim that all artifacts are byte-identical.
- The 38 existing unit tests pass. Live Client inspection did not expose the
  conversation header slot, so no new visual/mobile/browser end-to-end result is
  claimed. Existing DOM/fiber dependence and silent persistence-write failures
  remain pre-existing limitations, not regressions identified in this upgrade.
- Release verification includes extracting the published npm tarball and comparing
  its complete file set and bytes against the release tag, including both
  READMEs, the manifest, source and CHANGELOG.

## [0.1.11] - 2026-10-17

Verified against DeepSeek Harness `0.2.1-rc.2` (the latest `0.2.1` release
candidate) as well as `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`,
`0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`. No
logic change and no load-range change: every package this plugin consumes is
byte-identical between `0.2.1-alpha.5` and `0.2.1-rc.2`, and the `0.2.1` line
declared in `0.1.9` already admits prereleases of that tuple.

### Changed

- `dsh.compatibility.dshReleases` now records `0.2.1-rc.2` alongside
  `0.2.1-alpha.5`, `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`,
  `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`; both READMEs state all nine
  versions and name `0.2.1-rc.2` as the newest one.
- No other declaration moved. The range still lives in the top-level
  `engines.dsh` that `0.1.9` moved it to, and it stays unchanged because a
  comparator naming the `0.2.1` tuple admits that tuple's prereleases: the RC
  satisfies it under both DSH's `includePrerelease` precheck and node-semver's
  default rule, and the `0.2.1` final release will be admitted by the same
  alternative.

### Notes

- Measured difference between the two DSH releases for everything this plugin
  touches: the client bundles of `dsh-client-ui-workspace`,
  `dsh-client-ui-conversation`, `dsh-client-ui-layout` and `dsh-client-modules`,
  the compatibility precheck in `dsh-app-boot/lib/index.js`, and the Host-side
  `dsh-host-webserver` and `dsh-client-connection` code are all
  **byte-identical** — a diff of zero lines each.
- `evaluatePluginCompatibility` on the shipped manifest with runtime
  `0.2.1-rc.2` reports no unmet requirement, through the `engines.dsh`-first
  branch that `0.2.1-alpha.4` introduced.
- Measured end-to-end on the running `0.2.1-rc.2` web profile: the boot log
  disables no row of this plugin; the plugin's own route answers
  `GET /plugins/dsh-session-colors/marks` with `401` through the connection fence
  while an unregistered path under the same prefix answers `404`; the composed
  boot graph serves this package's `client.js` and the served bundle contains
  `src/client.js` verbatim; the client half prints
  `build=host-routes+animated-rows` with no page error; the header control renders
  inside the conversation header's utilities cluster on an open Session and the
  picker opens and closes; and the chip layer is present, click-through and
  reports `ready`. No chip was painted in this measurement, which is correct: the
  two marks in the store belong to Sessions that are not in the rendered sidebar,
  and the layer deliberately skips rows outside the scroll viewport.
- Published package contents were diffed against this repository: every one of
  the 11 whitelisted files in `@idoall/dsh-session-colors@0.1.10` on npm is
  byte-identical to the tagged source, and the same check is repeated for
  `0.1.11` after publication.
- `npm test` passes on this tree (38/38) and `npm pack --dry-run` still ships
  exactly the 11 whitelisted files.

## [0.1.10] - 2026-10-16

Verified against DeepSeek Harness `0.2.1-alpha.5` (the latest alpha) as well as
`0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`,
`0.1.7-rc.1` and `0.1.7-alpha.2`. No logic change and no declaration change beyond
the new entry: every package this plugin consumes is byte-identical between
`0.2.1-alpha.4` and `0.2.1-alpha.5`, and the load range already admitted
`0.2.1-alpha.5`.

### Changed

- `dsh.compatibility.dshReleases` now records `0.2.1-alpha.5` alongside
  `0.2.1-alpha.4`, `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`,
  `0.1.7-rc.1` and `0.1.7-alpha.2`; both READMEs state all eight versions.
- No other declaration moved. The load range is unchanged, and it stays in the
  top-level `engines.dsh` that `0.1.9` moved it to.

### Notes

- Measured difference between the two alphas for everything this plugin touches:
  the client bundles of `dsh-client-ui-workspace`, `dsh-client-ui-conversation`,
  `dsh-client-ui-layout` and `dsh-client-modules`, the compatibility precheck in
  `dsh-app-boot/lib/index.js`, and the Host-side `dsh-host-webserver` and
  `dsh-client-connection` code are all **byte-identical**. A diff of zero lines
  each, so there is nothing to adapt to and no control experiment to run.
- `evaluatePluginCompatibility` on the shipped manifest with runtime
  `0.2.1-alpha.5` reports no unmet requirement, through the `engines.dsh`-first
  branch that `0.2.1-alpha.4` introduced.
- Measured end-to-end on the running `0.2.1-alpha.5` web profile: the boot log
  disables no row of this plugin; the plugin's own route answers
  `GET /plugins/dsh-session-colors/marks` with `401` through the connection fence
  while an unregistered path under the same prefix answers `404`; the composed
  boot graph serves this package's `client.js` and the served bundle contains
  `src/client.js` verbatim; the client half prints
  `build=host-routes+animated-rows` with no page error; the header control renders
  on a marked Session and opens the picker; and each marked row at least partly
  inside the sidebar's scroll viewport gets its 4x16 chip, vertically centred in
  the 32px row at `left=14` against `row.left=12`, clear of the status dot.
- `npm test` passes on this tree (38/38) and `npm pack --dry-run` still ships
  exactly the 11 whitelisted files.

## [0.1.9] - 2026-10-16

Verified against DeepSeek Harness `0.2.1-alpha.4` (the latest alpha) as well as
`0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and
`0.1.7-alpha.2`. No logic change: every contract this plugin depends on is
unchanged, the boot gate accepts the same range under both semver rules, and this
release records the new alpha and moves the declared DSH requirement to the field
`0.2.1-alpha.4` actually enforces.

### Changed

- The declared DSH range moves from the namespaced `dsh.engines.dsh` to the
  **top-level `engines.dsh`**, with the value unchanged. `0.2.1-alpha.4` added an
  `engines.dsh`-first branch to the compatibility precheck: when that field is
  present it decides alone and `peerDependencies` are ignored, and the
  marketplace (`dsh-plugin-market`) builds its compatibility view from the same
  field. Nothing in DSH reads `dsh.engines.dsh`, so the requirement this plugin
  documented was previously inert metadata; the peer ranges carried the gate.
  On DSH releases up to `0.2.1-alpha.3` the top-level field is not read at all, so
  behaviour there is unchanged, and the test that guards the declaration now
  asserts the new location.
- `dsh.compatibility.dshReleases` now records `0.2.1-alpha.4` alongside
  `0.2.1-alpha.3`, `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and
  `0.1.7-alpha.2`; both READMEs state all seven versions.

### Notes

- The load range itself is unchanged: `>=0.2.1-alpha.3 <0.3.0` already admits
  `0.2.1-alpha.4` under DSH's `includePrerelease` precheck and under node-semver's
  default rule, so no alternative had to be added this time. The measured
  `evaluatePluginCompatibility` result for the shipped manifest on runtime
  `0.2.1-alpha.4` is "no unmet requirement".
- Contracts compared tag-by-tag between the two alphas:
  `dsh-client-ui-workspace`'s and `dsh-client-ui-layout`'s client bundles are
  **byte-identical**; in `dsh-client-ui-conversation` and `dsh-client-modules` the
  changed lines do not touch `conversation.session.header.utilities`,
  `sessionId` wiring, or the `__ModuleLoader__.load({ id, factory })`
  registration contract (the loader's change is a new boot-manifest release
  identity). The row still carries `data-row-key="session:<id>"` with
  `role="treeitem"` + `aria-selected`.
- Measured end-to-end on the running `0.2.1-alpha.4` web profile: the plugin's
  own route answers `GET /plugins/dsh-session-colors/marks` with `401` through the
  connection fence while an unregistered path under the same prefix answers
  `404`; the composed boot graph serves this package's `client.js` and the served
  bundle contains `src/client.js` verbatim; the client half prints
  `build=host-routes+animated-rows` with no page error; the header control renders
  on a marked Session and opens the picker; and each marked row that is at least
  partly inside the sidebar's scroll viewport gets its 4x16 chip, vertically
  centred in the 32px row (`chip.top` = row `top` + 8) at `left=14` against
  `row.left=12`, clear of the status dot.
- `npm test` passes on this tree (38/38) and `npm pack --dry-run` still ships
  exactly the 11 whitelisted files.

## [0.1.8] - 2026-10-15

Verified against DeepSeek Harness `0.2.1-alpha.3` (the latest alpha) as well as
`0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`. No
logic change: every contract this plugin depends on is unchanged, DSH's boot
precheck already accepted the previous range, and this release confirms the same
code on the new alpha and names its tuple in the declared load range.

### Changed

- The `peerDependencies` and `dsh.engines.dsh` ranges gain a fifth
  alternative: `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || >=0.2.0 <0.3.0 || >=0.2.1-alpha.3 <0.3.0`.
  Under node-semver's prerelease rule a prerelease is admitted only when a
  comparator names its exact `major.minor.patch`, so the verified `0.2.1` tuple
  has to be written out; a later `0.2.2-alpha.1` remains unadmitted. DSH's own
  boot check reads the range permissively (`includePrerelease`), which is why
  `0.2.1-alpha.3` already loaded on the previous range, and the fourth
  alternative is why stable `0.2.x` releases still load.
- `dsh.compatibility.dshReleases` now records `0.2.1-alpha.3` alongside
  `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`;
  both READMEs state all six versions.

### Notes

- Contracts verified present on `0.2.1-alpha.3`: the compatibility precheck
  accepts the manifest unchanged (`evaluatePluginCompatibility` returns no
  conflict); the client-modules `__ModuleLoader__.load({ id, factory })`
  contract, the `slots.inject`/`slots.register` pair, the
  `conversation.session.header.utilities` (session-scoped, `sessionId` standard
  prop) and `shell.overlay` slots, the `locale.register`/`bind` service and the
  `layout` service; and the sidebar row still carries
  `data-row-key="session:<id>"` with `role="treeitem"` + `aria-selected`.
- Measured end-to-end against the running `0.2.1-alpha.3` web profile: the
  plugin's own route answers `GET /plugins/dsh-session-colors/marks` with `200`
  (an unregistered path under the same prefix answers `404`); the composed boot
  graph serves `@idoall/dsh-session-colors/client.js`, and the served bundle
  contains `src/client.js` verbatim; in the browser the client half prints
  `[dsh-session-colors] build=host-routes+animated-rows` with no page error, the
  header control renders on a marked Session and opens the picker, and each
  marked visible row gets a 4x16 chip vertically centred in its 32px row
  (`chip.left=14` against `row.left=12`), clear of the status dot.
- The repository's own tests pass on this tree (38/38), and the `0.2.1-alpha.3`
  boot log disables only `browser-use` and `browser-use-playwright-mcp`, whose
  peers still pin `0.2.1-alpha.1`; this plugin is not among them.

## [0.1.7] - 2026-09-30

Verified against DeepSeek Harness `0.2.0-rc.2` (the latest release candidate) as
well as `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`. No logic
change: every contract this plugin depends on is unchanged between `0.2.0-rc.1`
and `0.2.0-rc.2`, and this release confirms the same code on the new RC and
records it in the declared range. `0.1.6` is rejected by the `0.2.0-rc.2` boot
precheck because its range stops at `0.2.0-rc.1`; `0.1.7` is what lifts that.

### Changed

- `src/client.js`'s header comment now names the slot the file actually
  registers on, `conversation.session.header.utilities`; it had kept the older
  `conversation.session.header.actions` spelling. Comment only: no executed
  statement changes.
- The `peerDependencies` and `dsh.engines.dsh` ranges gain a fourth
  alternative: `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || >=0.2.0 <0.3.0`.
  Under node-semver's prerelease rule a prerelease is admitted only when a
  comparator names its exact `major.minor.patch`, so `0.2.0-rc.2` has to be
  written out; a later `0.2.0-rc.3` remains unadmitted. The verified `0.1.7`
  line and the stable `0.2.0` line up to `<0.3.0` are unchanged.
- `dsh.compatibility.dshReleases` now records `0.2.0-rc.2` alongside
  `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`; both READMEs
  state all five versions.

### Notes

- Contracts verified unchanged between `0.2.0-rc.1` and `0.2.0-rc.2`: the
  compatibility precheck (`evaluatePluginCompatibility` and its callers) is
  byte-identical; the client-modules loader and the slot registration API differ
  only in package version numbers; `ui-workspace`'s row rendering
  (`Rows.tsx`, `AnimatedRows.tsx`, `WorkspaceBrowser.tsx`) is untouched and the
  row still carries `data-row-key="session:<id>"`, `role="treeitem"` and
  `aria-selected`; the `conversation.session.header.utilities` and
  `shell.overlay` catalog entries are identical; `ui-layout` and
  `ui-conversation` change only in `ConversationMainPanel`'s width-controls
  refactor and in locale strings.
- Measured end-to-end on a disposable `0.2.0-rc.2` web profile built for this
  release (the running profile is not touched): the plugin bundle mounts with no
  precheck warning, and in the browser the client half loads and prints
  `[dsh-session-colors] build=host-routes+animated-rows`, the header control
  renders inside `conversation.session.header.utilities`, the picker panel
  opens, a chosen colour round-trips through
  `GET`/`POST /plugins/dsh-session-colors/marks` with `persistence: "file"`, the
  chip lands vertically centred in the 32px Session row inside its 8px left
  padding, and clearing the mark removes both the mark and the chip.
- Control experiment: the same tarball at `0.1.6` is refused by
  `dsh plugin add` on `0.2.0-rc.2` with the reported `incompatible` error, while
  `0.1.7` installs and mounts.
- `0.1.7` supports DSH `0.2.0-rc.2`, `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`
  and `0.1.7-alpha.2`. Installations on an older DSH, including
  `0.1.6-alpha.2`, should stay on plugin `0.1.2`.

## [0.1.6] - 2026-09-28

Verified against DeepSeek Harness `0.2.0-rc.1` (the latest release candidate) as
well as `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`. No code change: every
contract this plugin depends on is unchanged between `0.1.7-rc.2` and
`0.2.0-rc.1`, and this release confirms the same code on the new RC and records
it.

### Changed

- The `peerDependencies` and `dsh.engines.dsh` ranges change from
  `>=0.1.7-alpha.2 <0.2.0` to
  `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || >=0.2.0 <0.3.0`. The old upper
  bound admitted `0.2.0-rc.1` only through node-semver's prerelease ordering; on
  the `0.2.0` **final** release the compatibility precheck would have disabled
  the plugin row at boot. Under node-semver's prerelease rule a prerelease is
  admitted only when a comparator names its exact `major.minor.patch`, so the
  new range has three alternatives: the verified `0.1.7` line, exactly
  `0.2.0-rc.1` (an untested `0.2.0-rc.2` stays out), and the stable `0.2.0`
  line up to `<0.3.0`.
- `dsh.compatibility.dshReleases` now records `0.2.0-rc.1` alongside
  `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`; both READMEs state all four
  versions.

### Notes

- Contracts verified unchanged between `0.1.7-rc.2` and `0.2.0-rc.1`: the
  client-modules loader and the slot registration API differ only in package
  version numbers; the compatibility precheck
  (`evaluatePluginCompatibility` and its callers) is byte-identical; the
  sidebar row keeps `data-row-key="session:<id>"`, `role="treeitem"` and
  `aria-selected`; `conversation.session.header.utilities` is still a
  session-scoped list; `shell.overlay` is still declared by `ui-layout`; the
  `slots`/`locale`/`layout` service faces and the `react@^18.2.0` baseline are
  unchanged.
- Verified on the running `0.2.0-rc.1` web-profile instance with the published
  `0.1.5`: the client half loads and prints its diagnostic line, the Host half's
  `GET /plugins/dsh-session-colors/marks` answers `200`, the header control
  renders, and DSH does not disable the plugin row.
- `0.1.6` supports DSH `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1` and
  `0.1.7-alpha.2`. Installations on an older DSH, including `0.1.6-alpha.2`,
  should stay on plugin `0.1.2`.

## [0.1.5] - 2026-09-25

Verified against DeepSeek Harness `0.1.7-rc.2` (the latest release candidate) as
well as `0.1.7-rc.1` and `0.1.7-alpha.2`. No code change: every contract this
plugin depends on is unchanged between `rc.1` and `rc.2`, and this release
confirms the same code on the second RC and records it.

### Added

- `dsh.compatibility.dshReleases` now records `0.1.7-rc.2` alongside
  `0.1.7-rc.1` and `0.1.7-alpha.2`; both READMEs state all three versions.
- The design record documents the one substantive addition in `rc.2` — the
  Session-row seats `sidebar.session.row.leading` and `sidebar.session.row.hover`
  — and why the chip deliberately stays on its own click-through layer instead of
  moving into that seat: the leading seat shares the status dot's 16px cell and is
  mounted only while a row is idle, so a chip placed there would disappear for
  running, waiting and archived Sessions.

### Notes

- The peer and `dsh.engines.dsh` ranges stay `>=0.1.7-alpha.2 <0.2.0`. Under
  node-semver's prerelease rule that range already admits `0.1.7-rc.2` (a
  comparator names the same `major.minor.patch`), so it was deliberately **not**
  widened for the second RC — widening would admit versions nobody tested.
- `0.1.5` supports DSH `0.1.7-rc.2`, `0.1.7-rc.1` and `0.1.7-alpha.2`.
  Installations on an older DSH, including `0.1.6-alpha.2`, should stay on plugin
  `0.1.2`.
- The duplicated `@deepseek-ai/schemastery` peer bullet in the English README was
  removed; the Chinese README already carried it once.

## [0.1.4] - 2026-09-23

Verified against DeepSeek Harness `0.1.7-rc.1` (the latest release candidate) as
well as `0.1.7-alpha.2`. No code change: `0.1.3` already absorbed the `0.1.7`
changes, and this release confirms the same code on the RC and records it.

### Added

- `dsh.compatibility.dshReleases` now records `0.1.7-rc.1` alongside
  `0.1.7-alpha.2`; both READMEs state both versions.
- The design record documents the new `0.1.7-rc.1` behaviour that makes the peer
  range load-bearing: boot evaluates `@deepseek-ai/dsh*` peers and **disables** a
  plugin row whose range the running version does not satisfy.

### Notes

- The peer and `dsh.engines.dsh` ranges stay `>=0.1.7-alpha.2 <0.2.0`. Under
  node-semver's prerelease rule that range already admits `0.1.7-rc.1` (a
  comparator names the same `major.minor.patch`), so it was deliberately **not**
  widened for the RC — widening would admit versions nobody tested.
- `0.1.4` supports DSH `0.1.7-rc.1` and `0.1.7-alpha.2`. Installations on an
  older DSH, including `0.1.6-alpha.2`, should stay on plugin `0.1.2`.

## [0.1.3] - 2026-09-23

Verified against DeepSeek Harness `0.1.7-alpha.2`. The first fix below is what
made the previous build fail to load on that release; the other two are a
declaration correctness fix and a visible behaviour fix.

### Fixed

- **The plugin could not load from a `link:` install on DSH 0.1.7.** From 0.1.7,
  only a linked plugin's **peer** dependencies resolve from the running
  installation; a plain dependency is looked up under the plugin's own
  `node_modules`, which a link install does not populate. `@deepseek-ai/schemastery`
  was a plain dependency and this repository ships no `node_modules`, so the Host
  half failed to import and the plugin never loaded. It is a peer now (kept in
  `devDependencies` for this repository's own tests).
- **The declared peer range excluded the release it was running on.**
  `>=0.1.6-0 <0.2.0` does **not** admit `0.1.7-alpha.2` under node-semver's
  default prerelease rule, so pnpm reports the peer as unmet (the plugin market's
  discovery check passes `includePrerelease`, which is why it did not surface as
  an outright incompatibility). The range is now `>=0.1.7-alpha.2 <0.2.0`, with a
  `dsh.engines.dsh` requirement and `dsh.compatibility.dshReleases` recording
  `0.1.7-alpha.2`.
- **Chips no longer stayed behind while rows glided.** DSH 0.1.7 moves sidebar
  rows with the Web Animations API (`element.animate`), which fires neither
  `transitionrun` nor `transitionend` and mutates no DOM. The layer only opened
  its bounded follow window on a transition event, so a collapse, expand or
  reorder left every chip at the position the glide started from. A row-list
  mutation and a window resize now re-measure once and enter the same 40-frame
  follow window; an unrelated body mutation re-measures once but opens no window,
  so a streaming transcript cannot keep a measuring loop alive.

### Changed

- The Session id is read from the row's own `data-row-key` (`session:<id>`, added
  in DSH 0.1.7) before falling back to the React fiber, so the common case no
  longer depends on React internals. The fiber fallback remains for older builds
  and search-result rows.
- The client build marker is `host-routes+animated-rows`.
- The docs-consistency test now evaluates the peer range with the prerelease
  rule instead of a substring check — the check that let the old, excluding range
  pass.

### Notes

- `0.1.3` supports DSH `0.1.7-alpha.2` only and declares
  `>=0.1.7-alpha.2 <0.2.0` as its Host requirement. Installations on an older DSH,
  including `0.1.6-alpha.2`, should stay on plugin `0.1.2`.

## [0.1.2] - 2026-09-22

### Fixed

- Chips no longer stay at their old coordinates for up to 20 seconds when a
  workspace is collapsed or expanded. Each mutation option set now gets its own
  `MutationObserver`: a second `observe()` call on the same target **replaces**
  the first one's options rather than merging them, so sharing one observer for
  `childList` and for the `body` class had silently stopped row additions and
  removals from being watched at all. The chips only moved when the 20-second peer
  poll happened to re-render the layer.

### Added

- A regression test that fails if two option sets ever share one observer again.

## [0.1.1] - 2026-09-22

Documentation only — no code change.

### Fixed

- The npm package no longer tells visitors it is unpublished. The `0.1.0` tarball
  was packed before the README was updated, so the package page carried a grey
  "not published" badge and an install section that said the package was not on
  npm yet. npm packages are immutable, so this needed a new version.

### Added

- `screenshots.json` declares the three screenshots the plugin-market detail view
  shows. It lives in this repository, so replacing one later is a push here rather
  than a pull request to the list.

### Notes

- First tag-driven release: pushing `v0.1.1` publishes through npm Trusted
  Publishing (OIDC), with no npm token and no manual second factor.

## [0.1.0] - 2026-09-22

First release.

### Added

- A colour mark for any Session, chosen from a system-style picker in the
  conversation header: saturation/value field, hue and alpha sliders, hex and
  RGBA fields, seven theme swatches, a saved-colours row, and screen eyedropper
  where the browser supports `EyeDropper`.
- A colour chip on the marked Session's sidebar row, painted into a
  frame-wide click-through overlay and clipped to the sidebar's scroll
  container.
- Host-side storage: marks live in `session-colors.json` under the profile's
  data directory, served by the plugin's own `GET`/`POST /plugins/dsh-session-colors/marks`
  routes, so a colour chosen on one device is visible on every other one,
  including over LAN and tunnels.
- Live cross-device pickup: the open page re-reads marks when it becomes visible
  again and on a slow interval.
- Optional `dataDir` config; without it marks live for the process only and the
  feature degrades instead of failing.
- Diagnostics on the overlay element (`data-dsh-sc-build`, `-status`,
  `-writable`, `-marks`, `-error`) so a device that shows nothing can say why
  from a plain DOM dump.



### Fixed

- The picker's hex field clipped its own value: seven characters (`#FFCC00`) did
  not fit in the 51px it had, so the panel showed `#FFCC0`. The hex column is
  wider than the numeric ones now and the inputs carry tighter padding, so the
  full value is visible.
- A colour chip is now visible inside a phone's sidebar drawer. Two causes
  stacked: DSH confines `shell.overlay` to a stacking context of its own
  (`z-index: 20`), so a mobile adapter that promotes the sidebar to a
  `position: fixed; z-index: 10000` drawer painted its opaque background over
  every chip; and that drawer slides in with a CSS transition, which fires no
  scroll, resize or DOM mutation, so the layer kept the off-screen coordinates it
  had while the drawer was closed. The layer now renders through a portal on
  `document.body`, measures the row's own ancestor chain to paint one level above
  whatever holds the sidebar (1 on a stock desktop, 10001 behind such a drawer),
  and follows an ancestor's transition. On the desktop the layer still sits below
  dialogs, and the build marker is now `host-routes+drawer-aware`, so a device can
  report which client it runs.

### Changed

- Both READMEs rewritten around what a reader needs first: the verified DSH
  version, requirements, usage, a compatibility table, cross-device storage,
  configuration, troubleshooting, security boundaries and uninstall. All three
  screenshots were retaken from the current build (sidebar marks, the picker, and
  a phone's drawer).
- The DSH version this build was verified against is now declared in
  `package.json` as `dsh.compatibility.dshReleases` (DSH ignores the field) and
  both READMEs must repeat exactly that list: a test fails if a README drops a
  version, if the claim falls outside the `peerDependencies` range, or if a
  README image stops resolving.
- Repository housekeeping, no change to what the package ships: the abandoned
  "pinned Sessions" line is **deleted** — its documents, its two demos, its test
  material and its evidence — so the repository holds only the shipping plugin and
  its own records. A test now keeps `docs/` to the design record plus
  `docs/images/` instead of letting a second spec grow back.
- `demos/session-color-mark-demo.html` was rebuilt as a single self-contained page
  that mirrors the real picker's styling and the chip's geometry (4×16 bar in the
  row's left padding, clear of the status dot).
