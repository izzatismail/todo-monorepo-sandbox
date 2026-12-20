/* Runs inside the page, after the app. Reports results via the data-results attribute on <body>.
   Used only by scripts/browser-check.js; never shipped with the app. */
(function () {
  'use strict';

  var step = new URLSearchParams(location.search).get('step');
  var r = { step: step, errors: [] };

  function $(id) {
    return document.getElementById(id);
  }
  function add(text) {
    $('new-item').value = text;
    $('add-form').requestSubmit();
  }
  function rowText(li) {
    return li.querySelector('span').textContent;
  }

  try {
    r.hasApp = Boolean(window.TodoApp && window.TodoApp.todo && window.TodoApp.storage);

    if (step === 'toggle-focus') {
      add('first');
      add('second');
      var box = $('list').children[0].querySelector('input');
      box.focus();
      r.focusedBefore = document.activeElement === box;
      box.click(); // same event path as pressing Space on a focused checkbox
      var active = document.activeElement;
      r.activeIsCheckbox = active.tagName === 'INPUT' && active.type === 'checkbox';
      r.activeBelongsToFirstItem =
        r.activeIsCheckbox && rowText(active.closest('li')) === 'first';
      r.firstIsDone = $('list').children[0].className === 'done';
    } else if (step === 'literal-html') {
      add('<b>x</b>');
      add('<img src=x onerror=document.body.setAttribute("pwned","1")>');
      r.rows = Array.prototype.map.call($('list').children, rowText);
      r.injectedElements = $('list').querySelectorAll('b, img').length;
      r.pwned = document.body.hasAttribute('pwned');
      r.ariaLabel = $('list').children[0].querySelector('button').getAttribute('aria-label');
    } else if (step === 'delete-focus') {
      add('first');
      $('list').children[0].querySelector('button').click();
      r.activeIsInput = document.activeElement === $('new-item');
      r.rowCount = $('list').children.length;
    } else if (step === 'seed-corrupt') {
      localStorage.setItem('todo-web:v1', '{not json');
    } else if (step === 'corrupt-then-add') {
      r.noticeAtLoad = $('notice').textContent;
      add('fresh');
      r.noticeAfterSave = $('notice').textContent;
      r.stored = localStorage.getItem('todo-web:v1');
    } else if (step === 'save-failure') {
      var original = Storage.prototype.setItem;
      Storage.prototype.setItem = function () {
        throw new Error('simulated quota error');
      };
      add('one');
      r.noticeAfterFailedSave = $('notice').textContent;
      r.rowsAfterFailedSave = $('list').children.length;
      Storage.prototype.setItem = original;
      add('two');
      r.noticeAfterRecovery = $('notice').textContent;
    }
  } catch (e) {
    r.errors.push(String(e && e.message));
  }

  document.body.setAttribute('data-results', JSON.stringify(r));
})();
