'use strict';
const js = require('@eslint/js');
const globals = require('globals');

// FR-8: item text must never be parsed as HTML. Ban the HTML-injection APIs outright.
const noHtmlInjection = [
  'error',
  {
    selector: "AssignmentExpression[left.property.name=/^(innerHTML|outerHTML)$/]",
    message: 'Do not assign HTML (FR-8). Use textContent.',
  },
  {
    selector: "CallExpression[callee.property.name=/^(insertAdjacentHTML|write|writeln)$/]",
    message: 'Do not inject HTML (FR-8). Use DOM methods and textContent.',
  },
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
    files: ['test/**/*.js', 'eslint.config.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
];
