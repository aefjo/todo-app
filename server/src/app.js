require("dotenv").config()

const express = require("express")
const cors = require("cors")
const pool = require("./config/db")

const productRoutes = require("./routes/productRoutes")

const app = express()

app.use(cors())
app.use(express.json())

// 🔥 AUTO CREATE TABLE
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price INTEGER NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `)

    console.log("Table ready ✅")
  } catch (err) {
    console.error("DB init error ❌", err.message)
  }
}

initDB()

// ROUTES
app.use("/api/products", productRoutes)

// TEST
app.get("/", (req, res) => {
  res.json({ message: "API running 🚀" })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})