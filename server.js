const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/**
 * @api {get} /products Get all products
 * @apiName GetProducts
 * @apiGroup Products
 * @apiSuccess {Object[]} products List of products
 */
app.get('/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

/**
 * @api {get} /products/:id Get single product
 * @apiName GetProduct
 * @apiGroup Products
 * @apiParam {Number} id Product ID
 */
app.get('/products/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Product not found" });
    res.json(row);
  });
});

/**
 * @api {post} /products Add new product
 * @apiName AddProduct
 * @apiGroup Products
 * @apiBody {String} name Product name
 * @apiBody {Number} price Price
 * @apiBody {String} description Description
 * @apiBody {String} image Image name
 */
app.post('/products', (req, res) => {
  const { name, price, description, image } = req.body;
  db.run(`INSERT INTO products (name, price, description, image) VALUES (?,?,?,?)`,
    [name, price, description, image],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: "✅ Product added successfully!" });
    });
});

/**
 * @api {put} /products/:id Update product
 * @apiName UpdateProduct
 * @apiGroup Products
 * @apiParam {Number} id Product ID
 */
app.put('/products/:id', (req, res) => {
  const { name, price, description, image } = req.body;
  db.run(`UPDATE products SET name=?, price=?, description=?, image=? WHERE id=?`,
    [name, price, description, image, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "✅ Product updated successfully!" });
    });
});

/**
 * @api {delete} /products/:id Delete product
 * @apiName DeleteProduct
 * @apiGroup Products
 * @apiParam {Number} id Product ID
 */
app.delete('/products/:id', (req, res) => {
  db.run(`DELETE FROM products WHERE id=?`, [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "✅ Product deleted successfully!" });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Simple Shop API running on http://localhost:${PORT}`);
});
