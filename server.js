const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const cards = rows.map(p =>
      '<div class="card">' +
      '<img src="' + p.image + '" alt="' + p.name + '">' +
      '<div class="info">' +
      '<h2>' + p.name + '</h2>' +
      '<p>' + p.description + '</p>' +
      '<span class="price">$' + p.price + '</span>' +
      '<button>Add to Cart</button>' +
      '</div></div>'
    ).join('');
    res.send('<!DOCTYPE html><html><head><title>TrendyShop</title>' +
      '<style>' +
      '* { margin:0; padding:0; box-sizing:border-box; }' +
      'body { font-family:Arial,sans-serif; background:#f5f5f5; }' +
      'h1 { text-align:center; padding:30px; color:#333; }' +
      '.grid { display:flex; flex-wrap:wrap; justify-content:center; gap:20px; padding:20px; }' +
      '.card { background:white; border-radius:12px; width:250px; box-shadow:0 2px 10px rgba(0,0,0,0.1); overflow:hidden; }' +
      '.card img { width:100%; height:200px; object-fit:cover; }' +
      '.info { padding:15px; }' +
      '.info h2 { font-size:1rem; margin-bottom:8px; }' +
      '.info p { font-size:0.85rem; color:#666; margin-bottom:10px; }' +
      '.price { font-size:1.2rem; font-weight:bold; color:#e44d26; }' +
      'button { display:block; width:100%; margin-top:10px; padding:10px; background:#333; color:white; border:none; border-radius:8px; cursor:pointer; }' +
      'button:hover { background:#e44d26; }' +
      '</style></head><body>' +
      '<h1>TrendyShop</h1>' +
      '<div class="grid">' + cards + '</div>' +
      '</body></html>');
  });
});

app.get('/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/products/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Product not found' });
    res.json(row);
  });
});

app.post('/products', (req, res) => {
  const { name, price, description, image } = req.body;
  db.run('INSERT INTO products (name, price, description, image) VALUES (?,?,?,?)',
    [name, price, description, image],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Product added!' });
    });
});

app.put('/products/:id', (req, res) => {
  const { name, price, description, image } = req.body;
  db.run('UPDATE products SET name=?, price=?, description=?, image=? WHERE id=?',
    [name, price, description, image, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Product updated!' });
    });
});

app.delete('/products/:id', (req, res) => {
  db.run('DELETE FROM products WHERE id=?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product deleted!' });
  });
});

app.listen(PORT, () => {
  console.log('Simple Shop API running on http://localhost:' + PORT);
});
