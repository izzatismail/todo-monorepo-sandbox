'use strict';
const js = require('@eslint/js');
const globals = require('globals');

// FR-8: item text must never be parsed as HTML. Ban the HTML-injection APIs outright,
// including bracket access (el['innerHTML'] = ...) and newer or indirect routes.
const HTML_PROPS = '/^(innerHTML|outerHTML)$/';
const HTML_CALLS =
  '/^(insertAdjacentHTML|write|writeln|setHTMLUnsafe|createContextualFragment|parseFromString)$/';
const noHtmlInjection = [
  'error',
  { selector: `AssignmentExpression[left.property.name=${HTML_PROPS}]`, message: 'Do not assign HTML (FR-8). Use textContent.' },
  { selector: `AssignmentExpression[left.computed=true][left.property.value=${HTML_PROPS}]`, message: 'Do not assign HTML (FR-8). Use textContent.' },
  { selector: `CallExpression[callee.property.name=${HTML_CALLS}]`, message: 'Do not inject HTML (FR-8). Use DOM methods and textContent.' },
  { selector: `CallExpression[callee.computed=true][callee.property.value=${HTML_CALLS}]`, message: 'Do not inject HTML (FR-8). Use DOM methods and textContent.' },
  { selector: "NewExpression[callee.name='DOMParser']", message: 'Do not parse HTML (FR-8).' },
];

module.exports = [
  { ignores: ['node_modules/'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser, ...globals.commonjs },
    },
    rules: { 'no-restricted-syntax': noHtmlInjection },
  },
  {
    files: ['test/**/*.js', 'eslint.config.js', 'scripts/browser-check.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
  {
    files: ['scripts/browser-harness.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser },
  },
];
