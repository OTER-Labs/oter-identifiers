// Checks the numbering, the headers, the table in the README and the links inside this repository.
//
//   node scripts/check.mjs [folder]
//
// No dependency and no network call. Exit code 0: clean. Exit code 1: at least one problem.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..'));
const STATUSES = ['Draft', 'Testnet', 'Active', 'Retired'];
const HEADER = ['OOI Title', 'Authors', 'Status', 'Created', 'Last Updated', 'Identifier Code', 'Package', 'Holds for', 'Networks'];
const DOCS = 'https://docs.oter.io/docs/protocol/identifiers/';
const problems = [];
const problem = (file, text) => problems.push(`${relative(ROOT, file)}: ${text}`);

const cells = (line) => line.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === '.git' || name === 'node_modules') return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });
}

/** The text without fenced code blocks; line numbers stay the same. */
function withoutFences(text) {
  let fence = false;
  return text.split('\n').map((line) => {
    if (/^\s*```/.test(line)) {
      fence = !fence;
      return '';
    }
    return fence ? '' : line;
  });
}

/** The anchors GitHub gives to the headings of a file. */
function anchors(path) {
  const seen = new Map();
  const out = new Set();
  for (const line of withoutFences(readFileSync(path, 'utf8'))) {
    const heading = /^#{1,6}\s+(.*?)\s*#*$/.exec(line);
    if (!heading) continue;
    const base = heading[1]
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, '')
      .replace(/\s/g, '-');
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.add(n ? `${base}-${n}` : base);
  }
  return out;
}

// 1. The sheets: numbers without a gap, and a complete header.
const sheetsDir = join(ROOT, 'sheets');
const sheets = new Map();
for (const name of readdirSync(sheetsDir).filter((n) => n.endsWith('.md')).sort()) {
  const path = join(sheetsDir, name);
  const number = /^OOI-(\d{3})\.md$/.exec(name)?.[1];
  if (!number) {
    problem(path, 'a sheet is named OOI-NNN.md');
    continue;
  }
  const expected = String(sheets.size + 1).padStart(3, '0');
  if (number !== expected) problem(path, `the next number is ${expected}`);
  const rows = withoutFences(readFileSync(path, 'utf8')).slice(0, 24).filter((l) => l.startsWith('|')).map(cells);
  if (rows[0]?.[0] !== `OOI-${number}`) problem(path, `the header does not start with OOI-${number}`);
  const header = Object.fromEntries(rows.map(([key, value]) => [key, value]));
  for (const key of HEADER) if (!header[key]) problem(path, `the header has no "${key}"`);
  if (header.Status && !STATUSES.includes(header.Status)) {
    problem(path, `status "${header.Status}" is not one of ${STATUSES.join(', ')}`);
  }
  const code = /`([^`]+)`/.exec(header['Identifier Code'] ?? '')?.[1];
  if (code && !/^[A-Z]+(_[A-Z]+)*_<BOND>_V\d+$/.test(code)) problem(path, `"${code}" is not <KIND>_<BOND>_V<n>`);
  sheets.set(number, { path, code, status: header.Status });
}

// 2. The table in the README: one row for each sheet, in order, with the same name and status.
const readme = join(ROOT, 'README.md');
const listed = readFileSync(readme, 'utf8').split('\n').filter((l) => /^\| \[OOI-/.test(l)).map(cells);
const listedNumbers = [];
for (const [link, name, , status, docs] of listed) {
  const [, number, target] = /^\[OOI-(\d{3})\]\(([^)]+)\)$/.exec(link) ?? [];
  listedNumbers.push(number);
  const sheet = sheets.get(number);
  if (!sheet) {
    problem(readme, `the table lists ${link}, and there is no such sheet`);
    continue;
  }
  if (target !== `sheets/OOI-${number}.md`) problem(readme, `OOI-${number} links to ${target}`);
  if (name !== `\`${sheet.code}\``) problem(readme, `OOI-${number} is named ${name}, its sheet says ${sheet.code}`);
  if (status !== sheet.status) problem(readme, `OOI-${number} has status ${status}, its sheet says ${sheet.status}`);
  if (sheet.status !== 'Draft' && !docs?.includes(DOCS)) problem(readme, `OOI-${number} has no link to its documentation`);
}
if (listedNumbers.join() !== [...sheets.keys()].join()) {
  problem(readme, `the table lists ${listedNumbers.join(', ')}; the sheets are ${[...sheets.keys()].join(', ')}`);
}

// 3. Links inside the repository, and things that do not belong in a public file.
for (const path of markdownFiles(ROOT)) {
  withoutFences(readFileSync(path, 'utf8')).forEach((line, i) => {
    const where = `line ${i + 1}: `;
    for (const [, target] of line.replace(/`[^`]*`/g, '').matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^https:\/\//.test(target)) continue;
      if (/^[a-z]+:/i.test(target)) {
        problem(path, `${where}use an https link instead of ${target}`);
        continue;
      }
      const [file, anchor] = target.split('#');
      const goal = file ? resolve(dirname(path), file) : path;
      if (relative(ROOT, goal).startsWith('..') || !existsSync(goal)) {
        problem(path, `${where}${target} leads nowhere`);
      } else if (anchor && !anchors(goal).has(anchor)) {
        problem(path, `${where}${target}: no such heading`);
      }
    }
  });
  // These two also inside code blocks.
  readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
    const where = `line ${i + 1}: `;
    if (/\/(Users|home)\/\w/.test(line)) problem(path, `${where}a path of somebody's computer`);
    if (/[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(line)) problem(path, `${where}an email address`);
  });
}

for (const text of problems) console.error(text);
console.log(problems.length ? `${problems.length} problem(s)` : `${sheets.size} sheets, no problems`);
process.exit(problems.length ? 1 : 0);
