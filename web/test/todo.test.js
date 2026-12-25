'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const todo = require('../src/todo.js');

test('validate trims and accepts normal text (FR-5, FR-7)', () => {
  assert.deepEqual(todo.validate('  Buy milk  '), { ok: true, value: 'Buy milk' });
});

test('validate rejects empty and whitespace-only text (FR-5, AC-4)', () => {
  assert.equal(todo.validate('').reason, 'empty');
  assert.equal(todo.validate('   \t\n ').reason, 'empty');
});

test('validate rejects non-strings', () => {
  assert.equal(todo.validate(undefined).reason, 'not-text');
  assert.equal(todo.validate(42).reason, 'not-text');
});

test('validate enforces the 200 character limit after trimming (FR-7)', () => {
  assert.equal(todo.validate('a'.repeat(200)).ok, true);
  assert.equal(todo.validate('a'.repeat(201)).reason, 'too-long');
  assert.equal(todo.validate('  ' + 'a'.repeat(200) + '  ').ok, true);
});

test('add appends at the end with the next id (FR-1, FR-6, AC-1)', () => {
  let r = todo.add([], 'one');
  assert.equal(r.added, true);
  r = todo.add(r.items, 'two');
  assert.deepEqual(r.items, [
    { id: 1, text: 'one', done: false },
    { id: 2, text: 'two', done: false },
  ]);
});

test('add does not mutate the input list', () => {
  const original = [{ id: 1, text: 'a', done: false }];
  const copy = JSON.parse(JSON.stringify(original));
  todo.add(original, 'b');
  assert.deepEqual(original, copy);
});

test('add with invalid text leaves the list unchanged (AC-4)', () => {
  const items = [{ id: 1, text: 'a', done: false }];
  const r = todo.add(items, '   ');
  assert.equal(r.added, false);
  assert.equal(r.items, items);
});

test('next id is highest id plus one (an id can be reused after deleting the last item)', () => {
  let items = todo.add([], 'a').items;
  items = todo.add(items, 'b').items;
  items = todo.remove(items, 2);
  items = todo.add(items, 'c').items;
  assert.deepEqual(
    items.map((i) => i.id),
    [1, 2],
  );
  assert.equal(todo.nextId([{ id: 5, text: 'x', done: false }]), 6);
  assert.equal(todo.nextId([]), 1);
});

test('toggle flips done both ways and only for the target (FR-2, AC-2)', () => {
  let items = todo.add(todo.add([], 'a').items, 'b').items;
  items = todo.toggle(items, 1);
  assert.deepEqual(
    items.map((i) => i.done),
    [true, false],
  );
  items = todo.toggle(items, 1);
  assert.deepEqual(
    items.map((i) => i.done),
    [false, false],
  );
});

test('toggle with unknown id changes nothing', () => {
  const items = [{ id: 1, text: 'a', done: false }];
  assert.deepEqual(todo.toggle(items, 99), items);
});

test('remove deletes only the target (FR-3, AC-3)', () => {
  const items = todo.add(todo.add([], 'a').items, 'b').items;
  assert.deepEqual(todo.remove(items, 1), [{ id: 2, text: 'b', done: false }]);
  assert.deepEqual(todo.remove(items, 99), items);
});

test('remaining counts items not done', () => {
  let items = todo.add(todo.add(todo.add([], 'a').items, 'b').items, 'c').items;
  items = todo.toggle(items, 2);
  assert.deepEqual(todo.remaining(items), { left: 2, total: 3 });
  assert.deepEqual(todo.remaining([]), { left: 0, total: 0 });
});

test('HTML in text is kept as literal text by the logic (FR-8, AC-5)', () => {
  const r = todo.add([], '<b>x</b>');
  assert.equal(r.items[0].text, '<b>x</b>');
});

test('parse accepts a valid list and returns clean copies (FR-4)', () => {
  const json = JSON.stringify([
    { id: 1, text: 'a', done: true, extra: 'ignored' },
    { id: 2, text: 'b', done: false },
  ]);
  assert.deepEqual(todo.parse(json), [
    { id: 1, text: 'a', done: true },
    { id: 2, text: 'b', done: false },
  ]);
  assert.deepEqual(todo.parse('[]'), []);
});

test('parse rejects corrupted or invalid data (FR-9, AC-6)', () => {
  const bad = [
    'not json',
    '',
    'null',
    '{}',
    '"text"',
    '[1,2]',
    '[null]',
    '[{"id":1,"text":"","done":false}]',
    '[{"id":1,"text":"   ","done":false}]',
    '[{"id":0,"text":"a","done":false}]',
    '[{"id":1.5,"text":"a","done":false}]',
    '[{"id":1,"text":"a","done":"no"}]',
    '[{"id":1,"text":"a"}]',
    '[{"id":1,"text":"a","done":false},{"id":1,"text":"b","done":false}]',
    JSON.stringify([{ id: 1, text: 'a'.repeat(201), done: false }]),
  ];
  for (const json of bad) {
    assert.equal(todo.parse(json), null, 'should reject: ' + json);
  }
});
