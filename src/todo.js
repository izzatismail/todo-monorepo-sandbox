/* Pure to-do logic. No DOM, no storage. Works in browsers (classic script) and Node (CommonJS). */
(function (root) {
  'use strict';

  var MAX_LENGTH = 200;

  /** Trim and validate item text. Returns { ok, value } or { ok: false, reason }. */
  function validate(text) {
    if (typeof text !== 'string') {
      return { ok: false, reason: 'not-text' };
    }
    var value = text.trim();
    if (value.length === 0) {
      return { ok: false, reason: 'empty' };
    }
    if (value.length > MAX_LENGTH) {
      return { ok: false, reason: 'too-long' };
    }
    return { ok: true, value: value };
  }

  /** Next id = highest existing id + 1 (1 for an empty list). */
  function nextId(items) {
    var max = 0;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id > max) {
        max = items[i].id;
      }
    }
    return max + 1;
  }

  /** Append an item. Returns { items, added, reason }. Never mutates the input. */
  function add(items, text) {
    var result = validate(text);
    if (!result.ok) {
      return { items: items, added: false, reason: result.reason };
    }
    var item = { id: nextId(items), text: result.value, done: false };
    return { items: items.concat([item]), added: true };
  }

  /** Flip the done flag of one item. Unknown id returns the list unchanged. */
  function toggle(items, id) {
    return items.map(function (item) {
      return item.id === id ? { id: item.id, text: item.text, done: !item.done } : item;
    });
  }

  /** Remove one item. Unknown id returns an equal list. */
  function remove(items, id) {
    return items.filter(function (item) {
      return item.id !== id;
    });
  }

  /** Counts for the "n of m left" line. */
  function remaining(items) {
    var left = 0;
    for (var i = 0; i < items.length; i++) {
      if (!items[i].done) {
        left++;
      }
    }
    return { left: left, total: items.length };
  }

  function isValidItem(item) {
    return (
      item !== null &&
      typeof item === 'object' &&
      Number.isInteger(item.id) &&
      item.id > 0 &&
      typeof item.text === 'string' &&
      item.text.trim().length > 0 &&
      item.text.length <= MAX_LENGTH &&
      typeof item.done === 'boolean'
    );
  }

  /** Parse stored JSON. Returns a clean items array, or null if anything is wrong. */
  function parse(json) {
    var data;
    try {
      data = JSON.parse(json);
    } catch {
      return null;
    }
    if (!Array.isArray(data)) {
      return null;
    }
    var seen = {};
    var clean = [];
    for (var i = 0; i < data.length; i++) {
      var item = data[i];
      if (!isValidItem(item) || seen[item.id]) {
        return null;
      }
      seen[item.id] = true;
      clean.push({ id: item.id, text: item.text, done: item.done });
    }
    return clean;
  }

  var api = {
    MAX_LENGTH: MAX_LENGTH,
    validate: validate,
    nextId: nextId,
    add: add,
    toggle: toggle,
    remove: remove,
    remaining: remaining,
    parse: parse,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.TodoApp = root.TodoApp || {};
    root.TodoApp.todo = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
