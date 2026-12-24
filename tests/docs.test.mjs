import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
// Every document this repository keeps. There is no second, abandoned spec to
// disambiguate: anything that stops describing what ships is deleted, not marked.
const core = ['AGENTS.md', 'README.md', 'README.zh.md', 'CHANGELOG.md', 'docs/plugin-design.zh.md', 'docs/RELEASING.md'];
const read = p => readFileSync(resolve(root, p), 'utf8');
const demos = readdirSync(resolve(root, 'demos')).filter(name => extname(name) === '.html');
const slug = h => h.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
function markdown(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') return [];
    const path = resolve(dir, entry.name);
    return entry.isDirectory() ? markdown(path) : extname(path) === '.md' ? [path] : [];
  });
}

// --- the small part of node-semver this project's declarations need ---------
// A comparator-set check with node-semver's prerelease rule: a version that
// carries a prerelease is admitted only when some comparator in the set names
// the same [major, minor, patch]. That rule is the whole reason a range like
// `>=0.1.6-0 <0.2.0` must not be read as "any 0.1.x": it excludes every
// `0.1.7-…` prerelease, which is what a DSH alpha release is.
const VERSION = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;
const compareIdentifiers = (a, b) => {
  const numeric = /^\d+$/;
  if (numeric.test(a) && numeric.test(b)) return Number(a) - Number(b);
  if (numeric.test(a)) return -1;
  if (numeric.test(b)) return 1;
  return a < b ? -1 : a > b ? 1 : 0;
};
function compareVersions(a, b) {
  for (let index = 0; index < 3; index += 1) {
    if (a.parts[index] !== b.parts[index]) return a.parts[index] - b.parts[index];
  }
  if (a.pre === undefined && b.pre === undefined) return 0;
  // A release outranks its own prereleases.
  if (a.pre === undefined) return 1;
  if (b.pre === undefined) return -1;
  const left = a.pre.split('.');
  const right = b.pre.split('.');
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    if (left[index] === undefined) return -1;
    if (right[index] === undefined) return 1;
    const order = compareIdentifiers(left[index], right[index]);
    if (order !== 0) return order;
  }
  return 0;
}
const parseVersion = raw => {
  const match = VERSION.exec(raw.trim());
  return match === null
    ? null
    : { parts: [Number(match[1]), Number(match[2]), Number(match[3])], pre: match[4] };
};
const sameTuple = (a, b) => a.parts.every((part, index) => part === b.parts[index]);
const COMPARATOR = /^(>=|<=|>|<|\^)?\s*(.+)$/;
/** Whether `version` satisfies a `||`-separated comparator set of `>=X <Y`/`^X` parts. */
function satisfies(version, range, { includePrerelease = false } = {}) {
  const target = parseVersion(version);
  if (target === null) return false;
  return range.split('||').some(alternative => {
    const parts = alternative.trim().split(/\s+/).filter(Boolean).map((part) => {
      const match = COMPARATOR.exec(part);
      return match === null ? null : { op: match[1] ?? '=', version: parseVersion(match[2]) };
    });
    if (parts.some(part => part === null || part.version === null)) return false;
    const holds = parts.every(({ op, version: bound }) => {
      const order = compareVersions(target, bound);
      if (op === '>=') return order >= 0;
      if (op === '>') return order > 0;
      if (op === '<=') return order <= 0;
      if (op === '<') return order < 0;
      if (op === '=') return order === 0;
      // `^X` is `>=X` plus the next breaking bump; these ranges are all 0.1.x,
      // so the next bump is the next minor.
      return order >= 0 && compareVersions(target, { parts: [bound.parts[0], bound.parts[1] + 1, 0], pre: '0' }) < 0;
    });
    if (!holds) return false;
    // DSH evaluates engines.dsh with { includePrerelease: true }: a prerelease
    // is then admitted by the comparators themselves. Node-semver's default
    // rule — what pnpm uses for peerDependencies — is stricter: only a
    // comparator naming this exact tuple opens the gate.
    if (includePrerelease) return true;
    if (target.pre === undefined) return true;
    return parts.some(({ version: bound }) => bound.pre !== undefined && sameTuple(bound, target));
  });
}

test('the documents that describe what ships exist and are non-empty', () => {
  for (const p of core) assert.ok(read(p).trim().length > 100, p);
});

test('docs/ holds only this project\'s own records', () => {
  // The abandoned "pinned Sessions" line used to live here as history. It is
  // deleted now, so this guard keeps the directory honest instead of letting a
  // second spec grow back beside the current one.
  const entries = readdirSync(resolve(root, 'docs'), { withFileTypes: true }).map(entry => entry.name);
  assert.deepEqual(entries.sort(), ['RELEASING.md', 'images', 'plugin-design.zh.md', 'releases']);
});

test('the release notes for the current version exist and are bilingual', () => {
  // The Release workflow refuses a tag whose notes file is missing or lacks the
  // cn/en anchors. Checking the same thing here means a tag push cannot be the
  // first time anyone notices.
  const { version } = JSON.parse(read('package.json'));
  const notes = read(`docs/releases/v${version}.md`);
  const escaped = version.replace(/\./g, '\\.');
  assert.match(notes, new RegExp(`<h3 id="cn-v${escaped}">`), 'Chinese section anchor');
  assert.match(notes, new RegExp(`<h3 id="en-v${escaped}">`), 'English section anchor');
});

test('all local Markdown and HTML links in project Markdown resolve', t => {
  let count = 0;
  const files = markdown(root);
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    // `src="…"` too: the READMEs carry screenshots, and a moved image is the
    // kind of breakage a link check should catch.
    for (const match of text.matchAll(/\]\(([^)]+)\)|href="([^"]+)"|src="([^"]+)"/g)) {
      const link = match[1] ?? match[2] ?? match[3];
      if (/^[a-z]+:/i.test(link)) continue;
      const [path, fragment] = link.split('#');
      const target = path ? resolve(dirname(file), decodeURIComponent(path)) : file;
      count++;
      assert.ok(existsSync(target), `${file}: missing ${link}`);
      if (fragment && statSync(target).isFile() && extname(target) === '.md') {
        const body = readFileSync(target, 'utf8');
        const anchors = [...body.matchAll(/^#{1,6}\s+(.+)$/gm)].map(m => slug(m[1]));
        const explicit = [...body.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
        assert.ok(anchors.includes(decodeURIComponent(fragment)) || explicit.includes(fragment), `${file}: missing anchor ${link}`);
      }
    }
  }
  t.diagnostic(`${files.length} Markdown files, ${count} local links/anchors checked; simple project-heading slug rules only`);
});

test('both READMEs cross-link, name the package and document the install', () => {
  const en = read('README.md');
  const zh = read('README.zh.md');
  assert.match(en, /href="README.zh.md"/);
  assert.match(zh, /href="README.md"/);
  // The published package name is the one thing both READMEs must agree on.
  assert.match(en, /@idoall\/dsh-session-colors/);
  assert.match(zh, /@idoall\/dsh-session-colors/);
  // Installing without the dataDir step would silently lose durability, so the
  // README must show both halves of the setup.
  for (const body of [en, zh]) {
    assert.match(body, /dsh plugin --profile/);
    assert.match(body, /dataDir/);
  }
  // The package name in the README must match package.json.
  const pkg = JSON.parse(read('package.json'));
  assert.ok(en.includes(pkg.name), 'README.md names the published package');
  assert.ok(zh.includes(pkg.name), 'README.zh.md names the published package');
  // String-level checks only, not proof of semantic translation equivalence.
});

test('both READMEs state the DSH range this build supports, not a release list', () => {
  // 0.1.26 retires the per-release "verified" enumeration. The claim a reader
  // needs is the supported band: everything from 0.1.7-alpha.2 up to, but not
  // including, 0.4.0. It has one machine-readable home (dsh.compatibility.dsh,
  // which DSH itself ignores) and every README must repeat the same range, so
  // the claim cannot drift from what the manifest says.
  const pkg = JSON.parse(read('package.json'));
  for (const [name, body] of [['README.md', read('README.md')], ['README.zh.md', read('README.zh.md')]]) {
    assert.ok(body.includes(`\`${pkg.version}\``), `${name} must name the plugin version ${pkg.version}`);
    const banner = body.split('\n').find(line => line.startsWith('> **✅'));
    assert.ok(banner?.includes('0.4.0'), `${name} banner must state the 0.4.0 upper bound`);
    const current = body.match(/(?:Current release:|当前版本：)[\s\S]*?(?=\n\n)/)?.[0];
    assert.ok(
      current?.includes(`\`${pkg.version}\``) && current.includes('0.4.0'),
      `${name} current release must name the plugin version and the 0.4.0 upper bound`,
    );
    const latestRows = body.split('\n').filter(line => line.startsWith('|') && line.includes('| `latest` |'));
    assert.equal(latestRows.length, 1, `${name} must have exactly one latest release row`);
    assert.ok(latestRows[0].startsWith(`| **\`${pkg.version}\`** |`), `${name} latest row must start with the current plugin version`);
    assert.ok(latestRows[0].includes('0.4.0'), `${name} latest row must state the 0.4.0 upper bound`);
    assert.ok(body.includes(`\`${pkg.dsh.compatibility.dsh}\``), `${name} must repeat the declared compatibility range`);
    const notes = read(`docs/releases/v${pkg.version}.md`);
    assert.ok(notes.includes('0.4.0'), 'current release notes state the 0.4.0 upper bound');
    assert.ok(read('CHANGELOG.md').includes(`## [${pkg.version}]`), 'CHANGELOG names current release');
    // The install command must not pin a version that can rot: it either follows
    // `latest` or names the version package.json declares. A pinned command that
    // nobody bumps keeps telling users to install an old release.
    const installs = [...body.matchAll(/add @idoall\/dsh-session-colors@([\w.-]+)/g)].map((m) => m[1]);
    assert.ok(installs.length > 0, `${name} must show an install command`);
    for (const pinned of installs) {
      assert.ok(
        pinned === 'latest' || pinned === pkg.version,
        `${name} install command pins @${pinned}: neither @latest nor the current ${pkg.version}`,
      );
    }
    assert.match(body, /compatibility|兼容性/, `${name} must have a compatibility section`);
  }
});

test('the declared React peer admits the runtime every supported shell ships', () => {
  // DSH 0.2.3-alpha.3 moved the Web and Desktop clients to React 19.3 (upgrade
  // guide v0.2.3-alpha.2/react-19-client-runtime); every supported release
  // before it put React 18.3 in the same module table. One build serves the
  // whole supported band, so the declared peer must admit both: a range naming
  // only React 18 reports an unmet peer on alpha.3, and one naming only React
  // 19 does the same on every older shell.
  const pkg = JSON.parse(read('package.json'));
  for (const [runtime, why] of [
    ['19.3.1', 'the React 19.3 runtime of DSH 0.2.3-alpha.3'],
    ['18.3.1', 'the React 18.3 runtime of the shells before alpha.3'],
    ['18.2.0', 'the oldest verified shell (DSH 0.1.7)'],
  ]) {
    assert.ok(satisfies(runtime, pkg.peerDependencies.react), `react peer ${pkg.peerDependencies.react} must admit ${why} (${runtime})`);
  }
  assert.equal(satisfies('17.0.2', pkg.peerDependencies.react), false, 'the React 17 line is not supported');
  // The development runtime follows the newest shell this build targets.
  assert.ok(satisfies('19.3.1', pkg.devDependencies.react), `dev react ${pkg.devDependencies.react} must be the alpha.3 runtime`);
});

test('the DSH compatibility claim is one open range below 0.4.0', () => {
  // 0.1.26 replaced the per-release "verified" enumeration with a single
  // declarative range. 0.1.27 widens its ceiling from 0.3.1 to 0.4.0 so every
  // DSH version below 0.4.0 — the whole 0.3 line plus the 0.4.0 prereleases —
  // is covered without a new plugin release. `dsh.compatibility` is this
  // project's own claim (DSH readers ignore it); the range that actually gates
  // loading is engines.dsh. Both must tell the same story, so every gating
  // range has to admit everyone the claim covers. DSH evaluates engines.dsh
  // with { includePrerelease: true }, so a prerelease anywhere below 0.4.0 is
  // admitted by the comparators themselves.
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.dsh.compatibility.dsh, '>=0.1.7-alpha.2 <0.4.0', 'one machine-readable range, no enumeration');
  assert.equal(pkg.dsh.compatibility.dshReleases, undefined, 'the per-release verified list stays retired');
  for (const range of [
    pkg.engines.dsh,
    pkg.peerDependencies['@deepseek-ai/dsh-client-ui-layout'],
    pkg.peerDependencies['@deepseek-ai/dsh-client-ui-conversation'],
  ]) {
    for (const version of [
      '0.1.7-alpha.2', '0.1.7-rc.2', '0.2.0-rc.1', '0.2.1-alpha.1', '0.2.2-rc.5',
      '0.2.3-alpha.4', '0.3.0-alpha.1', '0.3.0-rc.4', '0.3.0-rc.5', '0.3.0',
      '0.3.1', '0.3.5', '0.4.0-alpha.1', '0.4.0-alpha.99', '0.4.0-rc.1',
    ]) {
      assert.ok(satisfies(version, range, { includePrerelease: true }), `range ${range} must admit ${version}`);
    }
    // The floor and the ceiling both have teeth: 0.4.0 itself and everything
    // above it stay out of range, as does anything older than the floor.
    for (const version of ['0.1.7-alpha.1', '0.1.6-alpha.2', '0.4.0', '0.4.1', '0.5.0']) {
      assert.equal(satisfies(version, range, { includePrerelease: true }), false, `range ${range} must refuse ${version}`);
    }
  }
  // Under node-semver's default rule — the one pnpm uses for peerDependencies —
  // every stable release below 0.4.0 and every 0.3.0 prerelease is admitted by
  // the tail's tuple, so a new 0.3.0 RC or any 0.3.x final needs no new plugin
  // version. A 0.4.0 prerelease is admitted by DSH's includePrerelease precheck
  // but not by this stricter rule; that is the same asymmetry 0.1.26 documented
  // for 0.3.1-rc.* and it only affects pnpm's peer warning, never loading.
  for (const range of [
    pkg.peerDependencies['@deepseek-ai/dsh-client-ui-layout'],
    pkg.peerDependencies['@deepseek-ai/dsh-client-ui-conversation'],
  ]) {
    for (const version of ['0.3.0-alpha.1', '0.3.0-rc.4', '0.3.0-rc.5', '0.3.0-rc.99', '0.3.0', '0.3.1', '0.3.5']) {
      assert.ok(satisfies(version, range), `peer range ${range} must admit ${version} without a new tuple branch`);
    }
    assert.equal(satisfies('0.4.0', range), false, `peer range ${range} must refuse 0.4.0`);
    assert.equal(satisfies('0.4.0-alpha.1', range), false, 'the default rule does not admit a 0.4.0 prerelease; DSH precheck does');
  }
  assert.ok(satisfies('0.4.0-alpha.1', pkg.engines.dsh, { includePrerelease: true }), 'the running 0.4.0-alpha.1 is admitted by the DSH precheck');
  assert.equal(satisfies('0.4.0', pkg.engines.dsh, { includePrerelease: true }), false, '0.4.0 itself is the boundary and is out of range');
});

test('every standalone demo has one inline script that parses without dependencies', () => {
  assert.ok(demos.length > 0, 'the repository ships standalone demos');
  for (const name of demos) {
    const html = read(`demos/${name}`);
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    assert.equal(scripts.length, 1, `${name} must have exactly one inline script`);
    assert.equal(scripts[0][1].trim(), '', `${name} must not carry script attributes`);
    new Script(scripts[0][2], { filename: `demos/${name}:inline` });
  }
});

test('static demo markup has unique IDs and no external script/stylesheet references', () => {
  for (const name of demos) {
    const html = read(`demos/${name}`);
    const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${name} must not repeat an id`);
    assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=|<link\b[^>]*\brel=["']stylesheet/i, name);
  }
  // Narrow static checks, not a general security/network isolation guarantee.
});

test('the README screenshots are real PNGs of the expected shape', () => {
  const expected = {
    'sidebar-chips.png': [280, 610],
    'color-picker.png': [276, 510],
    'mobile-drawer.png': [430, 932],
  };
  for (const [name, [width, height]] of Object.entries(expected)) {
    const png = readFileSync(resolve(root, 'docs/images', name));
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${name} must be a PNG`);
    assert.equal(png.readUInt32BE(16), width, `${name} width`);
    assert.equal(png.readUInt32BE(20), height, `${name} height`);
  }
});
