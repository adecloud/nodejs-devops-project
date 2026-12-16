
const { test } = require('node:test');
const assert = require('node:assert');
const { calculateTotal, server } = require('../src/app');

test('calculateTotal should return the correct total', () => {
  assert.strictEqual(calculateTotal(100, 3), 300);
});

test('GET /calculate should return the calculated total', async (t) => {
  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  });

  const port = server.address().port;
  const response = await fetch(
    `http://127.0.0.1:${port}/calculate?price=100&quantity=3`
  );

  const data = await response.json();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(data.total, 300);
});

