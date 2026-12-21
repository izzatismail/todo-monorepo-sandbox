/* DOM wiring and rendering only. All logic lives in todo.js and storage.js. */
(function (root) {
  'use strict';

  if (typeof document === 'undefined') {
    return;
  }

  var todo = root.TodoApp.todo;

  // Accessing window.localStorage can itself throw (blocked storage), so guard it.
  function getStore() {
    try {
      return root.localStorage;
    } catch {
      return null;
    }
  }
  var storage = root.TodoApp.storage.create(getStore());

  var form = document.getElementById('add-form');
  var input = document.getElementById('new-item');
  var list = document.getElementById('list');
  var empty = document.getElementById('empty');
  var counter = document.getElementById('counter');
  var notice = document.getElementById('notice');

  var loaded = storage.load();
  var items = loaded.items;
  if (loaded.error) {
    notice.textContent = 'Saved items could not be loaded.';
  }

  // A successful save clears any earlier notice (load or save failure).
  function persist() {
    notice.textContent = storage.save(items) ? '' : 'Changes could not be saved.';
  }

  // focusId: id of the item whose checkbox should keep keyboard focus after the list is rebuilt.
  function render(focusId) {
    var toFocus = null;
    list.textContent = '';
    items.forEach(function (item) {
      var li = document.createElement('li');
      if (item.done) {
        li.className = 'done';
      }

      var label = document.createElement('label');
      var box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = item.done;
      box.addEventListener('change', function () {
        items = todo.toggle(items, item.id);
        persist();
        render(item.id);
      });
      if (item.id === focusId) {
        toFocus = box;
      }
      var text = document.createElement('span');
      text.textContent = item.text;
      label.appendChild(box);
      label.appendChild(text);

      var del = document.createElement('button');
      del.type = 'button';
      del.textContent = '\u00d7';
      del.setAttribute('aria-label', 'Delete ' + item.text);
      del.addEventListener('click', function () {
        items = todo.remove(items, item.id);
        persist();
        render();
        input.focus();
      });

      li.appendChild(label);
      li.appendChild(del);
      list.appendChild(li);
    });

    if (toFocus) {
      toFocus.focus();
    }

    var counts = todo.remaining(items);
    empty.hidden = counts.total !== 0;
    counter.textContent = counts.total === 0 ? '' : counts.left + ' of ' + counts.total + ' left';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var result = todo.add(items, input.value);
    if (result.added) {
      items = result.items;
      input.value = '';
      persist();
      render();
    }
    input.focus();
  });

  render();
})(typeof globalThis !== 'undefined' ? globalThis : this);
