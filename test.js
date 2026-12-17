'use strict';

const assert = require('node:assert/strict');
const { addTask, completeTask, renderBoard } = require('./index.js');

const empty = [];
const first = addTask(empty, '  Check harbor lights  ');
assert.deepEqual(empty, []);
assert.deepEqual(first, [
  { id: 1, title: 'Check harbor lights', done: false }
]);

const second = addTask(first, 'Paint the board');
assert.equal(second[1].id, 2);
assert.equal(first.length, 1);

const completed = completeTask(second, 1);
assert.equal(second[0].done, false);
assert.equal(completed[0].done, true);
assert.deepEqual(completeTask(completed, 1), completed);
assert.equal(renderBoard(empty), 'Board is empty.');
assert.equal(renderBoard(completed),
  '1. [x] Check harbor lights\n2. [ ] Paint the board');

assert.throws(() => addTask([], '  '), /title/);
assert.throws(() => addTask([], null), /title/);
assert.throws(() => completeTask(second, 99), /not found/);
assert.throws(() => renderBoard({}), /Invalid board/);
assert.throws(() => renderBoard([{ id: 1 }]), /Invalid board/);
assert.throws(() => renderBoard([first[0], first[0]]), /Invalid board/);
assert.throws(() => addTask([
  { id: Number.MAX_SAFE_INTEGER, title: 'Last task', done: false }
], 'Overflow'), /exhausted/);

// Array.every skips holes; board validation must not.
const sparse = new Array(1);
const mixed = [first[0]];
mixed.length = 2;
for (const board of [sparse, mixed]) {
  assert.throws(() => addTask(board, 'Another task'), /Invalid board/);
  assert.throws(() => completeTask(board, 1), /Invalid board/);
  assert.throws(() => renderBoard(board), /Invalid board/);
}
assert.equal(sparse.length, 1);
assert.equal(0 in sparse, false);
assert.equal(mixed.length, 2);
assert.equal(1 in mixed, false);
assert.equal(mixed[0], first[0]);
assert.equal(first[0].done, false);

console.log('All tests passed.');
