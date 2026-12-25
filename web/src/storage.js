/* Persistence wrapper. The store object is injected (window.localStorage in the browser, a fake in tests). */
(function (root) {
  'use strict';

  var todo =
    typeof module !== 'undefined' && module.exports ? require('./todo.js') : root.TodoApp.todo;

  var KEY = 'todo-web:v1';

  /**
   * Create a storage helper around a Storage-like object ({ getItem, setItem }).
   * `store` may be null/undefined when the browser blocks storage.
   */
  function create(store) {
    return {
      /** Returns { items, error }. Missing data is an empty list without error (first run). */
      load: function () {
        var raw;
        try {
          raw = store.getItem(KEY);
        } catch {
          return { items: [], error: true };
        }
        if (raw === null || raw === undefined) {
          return { items: [], error: false };
        }
        var items = todo.parse(raw);
        if (items === null) {
          return { items: [], error: true };
        }
        return { items: items, error: false };
      },
      /** Returns true if saved, false if storage failed (quota, blocked, etc.). */
      save: function (items) {
        try {
          store.setItem(KEY, JSON.stringify(items));
          return true;
        } catch {
          return false;
        }
      },
    };
  }

  var api = { KEY: KEY, create: create };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.TodoApp = root.TodoApp || {};
    root.TodoApp.storage = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
