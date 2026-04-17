const productModel = require("../models/productModel")

const getProducts = async (req, res) => {
  try {
    const data = await productModel.getAllProducts()
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const getProduct = async (req, res) => {
  try {
    const data = await productModel.getProductById(req.params.id)
    if (!data) return res.status(404).json({ message: "Product not found" })
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const createProduct = async (req, res) => {
  try {
    const { name, price } = req.body

    if (!name || !price) {
      return res.status(400).json({ message: "Name and price required" })
    }

    const data = await productModel.createProduct(req.body)
    res.status(201).json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const updateProduct = async (req, res) => {
  try {
    const data = await productModel.updateProduct(req.params.id, req.body)
    if (!data) return res.status(404).json({ message: "Product not found" })
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const deleteProduct = async (req, res) => {
  try {
    await productModel.deleteProduct(req.params.id)
    res.json({ message: "Deleted successfully" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
}