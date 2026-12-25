'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const storage = require('../src/storage.js');

function fakeStore(initial) {
  const data = new Map(Object.entries(initial || {}));
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => {
      data.set(k, String(v));
    },
    _data: data,
  };
}

test('first run: missing key gives empty list without error', () => {
  const s = storage.create(fakeStore());
  assert.deepEqual(s.load(), { items: [], error: false });
});

test('save then load round-trips items (FR-4, AC-1 to AC-3)', () => {
  const store = fakeStore();
  const s = storage.create(store);
  const items = [
    { id: 1, text: 'Buy milk', done: false },
    { id: 2, text: 'Pay bill', done: true },
  ];
  assert.equal(s.save(items), true);
  assert.deepEqual(storage.create(store).load(), { items, error: false });
});

test('uses the versioned key', () => {
  const store = fakeStore();
  storage.create(store).save([]);
  assert.deepEqual([...store._data.keys()], ['todo-web:v1']);
});

test('corrupted JSON gives empty list plus error (FR-9, AC-6)', () => {
  const s = storage.create(fakeStore({ 'todo-web:v1': '{not json' }));
  assert.deepEqual(s.load(), { items: [], error: true });
});

test('valid JSON of the wrong shape gives empty list plus error (FR-9)', () => {
  const s = storage.create(fakeStore({ 'todo-web:v1': '[{"id":"x"}]' }));
  assert.deepEqual(s.load(), { items: [], error: true });
});

test('getItem throwing (storage blocked) gives empty list plus error (FR-9)', () => {
  const blocked = {
    getItem() {
      throw new Error('SecurityError');
    },
    setItem() {
      throw new Error('SecurityError');
    },
  };
  const s = storage.create(blocked);
  assert.deepEqual(s.load(), { items: [], error: true });
  assert.equal(s.save([]), false);
});

test('missing store object (null) does not crash', () => {
  const s = storage.create(null);
  assert.deepEqual(s.load(), { items: [], error: true });
  assert.equal(s.save([]), false);
});

test('setItem throwing (quota) returns false instead of crashing', () => {
  const s = storage.create({
    getItem: () => null,
    setItem() {
      throw new Error('QuotaExceededError');
    },
  });
  assert.equal(s.save([{ id: 1, text: 'a', done: false }]), false);
});
