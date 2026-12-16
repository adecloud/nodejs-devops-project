
const http = require('node:http');

function calculateTotal(price, quantity) {
  return price * quantity;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/calculate') {
    const price = Number(url.searchParams.get('price'));
    const quantity = Number(url.searchParams.get('quantity'));

    if (
      !Number.isFinite(price) ||
      !Number.isFinite(quantity) ||
      url.searchParams.get('price') === null ||
      url.searchParams.get('quantity') === null ||
      price < 0 ||
      quantity < 0
    ) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Please provide valid price and quantity.' }));
      return;
    }

    const total = calculateTotal(price, quantity);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ total }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Route not found' }));
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

module.exports = { calculateTotal, server };

