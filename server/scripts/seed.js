require("dotenv").config()
const pool = require("../src/config/db")

const seedProducts = async () => {
  try {
    // optional: hapus data lama biar bersih
    await pool.query("DELETE FROM products")

    // reset auto increment (biar id mulai dari 1 lagi)
    await pool.query("ALTER SEQUENCE products_id_seq RESTART WITH 1")

    // insert dummy data
    await pool.query(`
      INSERT INTO products (name, price, description)
      VALUES
      ('Laptop Gaming', 18000000, 'High performance gaming laptop'),
      ('Mechanical Keyboard', 750000, 'RGB mechanical keyboard'),
      ('Wireless Mouse', 250000, 'Ergonomic wireless mouse'),
      ('Monitor 24 Inch', 2200000, 'Full HD IPS monitor'),
      ('Headset Gaming', 500000, 'Surround sound headset');
    `)

    console.log("Seeding success ✅")
    process.exit()
  } catch (err) {
    console.error("Seeding error ❌", err.message)
    process.exit(1)
  }
}

seedProducts()