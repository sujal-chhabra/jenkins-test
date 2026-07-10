const test = require('node:test');
const assert = require('node:assert');
const { add, subtract } = require('../math');

test('add() adds two numbers correctly', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract() subtracts two numbers correctly', () => {
  assert.strictEqual(subtract(5, 3), 2);
});
