
const test = require('node:test');
const assert = require('node:assert');
const calculateTotal = require('../src/app');

test('calculates the total price correctly', () => {
  const result = calculateTotal(100, 3);

  assert.strictEqual(result, 300);
});

