'use strict';
/*
 * Browser regression check. Runs the real app in headless Chrome from a temporary copy
 * (the project folder is not modified) and asserts behaviour that unit tests cannot cover.
 *
 * Usage: node scripts/browser-check.js [project-root]
 * Chrome: set CHROME_BIN, or it looks for a standard Chrome/Chromium install.
 * Exit codes: 0 all passed, 1 a check failed, 2 Chrome not found (nothing was verified).
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (path.isAbsolute(c)) {
      if (fs.existsSync(c)) return c;
    } else {
      try {
        return execFileSync('which', [c], { encoding: 'utf8' }).trim();
      } catch {
        // try the next candidate
      }
    }
  }
  return null;
}

const chrome = findChrome();
if (!chrome) {
  console.error('Chrome/Chromium not found (set CHROME_BIN). Nothing was verified.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'todo-browser-'));
for (const f of ['index.html', 'styles.css']) {
  fs.copyFileSync(path.join(root, f), path.join(tmp, f));
}
fs.cpSync(path.join(root, 'src'), path.join(tmp, 'src'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'browser-harness.js'), path.join(tmp, 'harness.js'));
const html = fs
  .readFileSync(path.join(tmp, 'index.html'), 'utf8')
  .replace('<script src="src/app.js"></script>', '<script src="src/app.js"></script>\n<script src="harness.js"></script>');
fs.writeFileSync(path.join(tmp, 'index.html'), html);

function decode(s) {
  return s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function run(step, profile) {
  const out = execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      `--user-data-dir=${path.join(tmp, 'profile-' + profile)}`,
      '--virtual-time-budget=4000',
      '--dump-dom',
      `${pathToFileURL(path.join(tmp, 'index.html')).href}?step=${step}`,
    ],
    { encoding: 'utf8', timeout: 60000, stdio: ['ignore', 'pipe', 'ignore'] },
  );
  const m = out.match(/data-results="([^"]*)"/);
  if (!m) throw new Error(`no results from step "${step}" (scripts blocked or page failed)`);
  return JSON.parse(decode(m[1]));
}

const failures = [];
function check(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  -> ' + JSON.stringify(detail)}`);
  if (!ok) failures.push(name);
}

try {
  let r = run('toggle-focus', 'a');
  check('app scripts ran under the CSP', r.hasApp === true && r.errors.length === 0, r);
  check('M1: focus stays on the toggled checkbox', r.focusedBefore && r.activeBelongsToFirstItem, r);
  check('toggle marked the item done', r.firstIsDone === true, r);

  r = run('literal-html', 'e');
  check(
    'm4/AC-5: HTML in item text is shown literally, nothing injected or executed',
    r.rows[0] === '<b>x</b>' && r.rows[1].startsWith('<img') && r.injectedElements === 0 && r.pwned === false,
    r,
  );

  r = run('delete-focus', 'b');
  check('delete removes the row and returns focus to the input', r.activeIsInput && r.rowCount === 0, r);

  run('seed-corrupt', 'c');
  r = run('corrupt-then-add', 'c');
  check('load failure shows the notice', r.noticeAtLoad === 'Saved items could not be loaded.', r);
  check('Q1: next successful save clears the load notice', r.noticeAfterSave === '', r);

  r = run('save-failure', 'd');
  check('failed save shows the save notice', r.noticeAfterFailedSave === 'Changes could not be saved.', r);
  check('m3: next successful save clears the save notice', r.noticeAfterRecovery === '', r);
} catch (e) {
  check('browser run completed', false, String(e.message));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll browser checks passed.');
