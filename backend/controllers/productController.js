// Controller for product
const Product = require("../models/Product");

// get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// create a new product
exports.createProduct = async (req, res) => {
  try {
    const { title, price, description, category, qty } = req.body;
    const newProduct = new Product({
      title,
      price,
      description,
      category,
      qty,
    });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// get product by id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// delete product by id
exports.deleteProductById = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// update product by id
exports.updateProductById = async (req, res) => {
  try {
    const { title, price, description, category, qty } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { title, price, description, category, qty },
      { new: true },
    );
    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};
