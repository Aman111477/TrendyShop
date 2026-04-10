const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./shop.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT
  )`);

  db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
    if (row.count === 0) {
      db.run(`INSERT INTO products (name, price, description) VALUES 
        ('Wireless Headphones', 79.99, 'Premium noise-cancelling headphones'),
        ('Smart Watch Pro', 199.99, 'Fitness tracker with heart monitor'),
        ('Laptop Stand', 29.99, 'Ergonomic aluminium stand'),
        ('Bluetooth Speaker', 49.99, 'Portable waterproof speaker')
      `);
      console.log('Sample products added!');
    }
  });
});

module.exports = db;
