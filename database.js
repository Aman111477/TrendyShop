const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./shop.db');

db.serialize(() => {
  db.run('CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price REAL NOT NULL, description TEXT, image TEXT)');
  db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO products (name, price, description, image) VALUES ('Wireless Headphones', 79.99, 'Premium noise-cancelling headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400')");
      db.run("INSERT INTO products (name, price, description, image) VALUES ('Smart Watch Pro', 199.99, 'Fitness tracker with heart monitor', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400')");
      db.run("INSERT INTO products (name, price, description, image) VALUES ('Laptop Stand', 29.99, 'Ergonomic aluminium stand', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400')");
      db.run("INSERT INTO products (name, price, description, image) VALUES ('Bluetooth Speaker', 49.99, 'Portable waterproof speaker', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400')");
    }
  });
});

module.exports = db;
