'use strict';
// Guards FR-8: the lint config must reject every HTML-injection route we know of,
// and must not reject the safe APIs the app uses.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { ESLint } = require('eslint');

const eslint = new ESLint({ cwd: path.join(__dirname, '..') });

async function restricted(code) {
  const [result] = await eslint.lintText(code, { filePath: 'src/sample.js' });
  return result.messages.filter((m) => m.ruleId === 'no-restricted-syntax');
}

const banned = {
  'innerHTML assignment': "el.innerHTML = '<b>x</b>';",
  'outerHTML assignment': "el.outerHTML = 'x';",
  'bracket innerHTML assignment': "el['innerHTML'] = 'x';",
  'bracket outerHTML assignment': "el['outerHTML'] = 'x';",
  insertAdjacentHTML: "el.insertAdjacentHTML('beforeend', 'x');",
  'bracket insertAdjacentHTML': "el['insertAdjacentHTML']('beforeend', 'x');",
  setHTMLUnsafe: "el.setHTMLUnsafe('x');",
  'document.write': "document.write('x');",
  createContextualFragment: "range.createContextualFragment('x');",
  DOMParser: "new DOMParser().parseFromString('x', 'text/html');",
};

for (const [name, code] of Object.entries(banned)) {
  test(`lint rejects ${name} (FR-8)`, async () => {
    assert.ok((await restricted(code)).length > 0, `not flagged: ${code}`);
  });
}

test('lint allows the safe APIs the app uses', async () => {
  const code = "el.textContent = 'x'; el.setAttribute('aria-label', 'x'); el.appendChild(child);";
  assert.deepEqual(await restricted(code), []);
});
