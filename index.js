'use strict';

const fs = require('node:fs');
const path = require('node:path');

function validate(tasks) {
  if (!Array.isArray(tasks) || !Array.from(tasks).every(task =>
    task && Number.isSafeInteger(task.id) && task.id > 0 &&
    typeof task.title === 'string' && task.title.trim() &&
    typeof task.done === 'boolean'
  ) || new Set(tasks.map(task => task.id)).size !== tasks.length) {
    throw new Error('Invalid board data.');
  }
}

function addTask(tasks, title) {
  validate(tasks);
  if (typeof title !== 'string' || !title.trim()) {
    throw new Error('A task title is required.');
  }
  const id = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  if (!Number.isSafeInteger(id)) throw new Error('Task IDs exhausted.');
  return [...tasks, { id, title: title.trim(), done: false }];
}

function completeTask(tasks, id) {
  validate(tasks);
  if (!tasks.some(task => task.id === id)) {
    throw new Error('Task not found.');
  }
  return tasks.map(task => task.id === id ? { ...task, done: true } : task);
}

function renderBoard(tasks) {
  validate(tasks);
  return tasks.length ? tasks.map(task =>
    `${task.id}. [${task.done ? 'x' : ' '}] ${task.title}`
  ).join('\n') : 'Board is empty.';
}

function main(args) {
  const [command = 'list', ...values] = args;
  if (!['list', 'add', 'done'].includes(command) ||
      (command === 'list' && values.length) ||
      (command === 'done' && (values.length !== 1 || !/^[1-9]\d*$/.test(values[0])))) {
    throw new Error('Usage: node index.js [list | add <title> | done <id>]');
  }

  const file = path.resolve('amber-board.json');
  let tasks;
  try {
    tasks = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    tasks = [];
  }
  validate(tasks);

  if (command === 'add') {
    tasks = addTask(tasks, values.join(' '));
  } else if (command === 'done') {
    tasks = completeTask(tasks, Number(values[0]));
  }

  if (command !== 'list') {
    fs.writeFileSync(file, JSON.stringify(tasks, null, 2) + '\n');
  }
  console.log(renderBoard(tasks));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { addTask, completeTask, renderBoard };
