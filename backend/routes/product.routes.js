// Routes for product entity
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// get all products
router.get('/', productController.getAllProducts);

// get a single product by id
router.get('/:id', productController.getProductById);

// create a new product
router.post('/', productController.createProduct);

// update an existing product by id
router.put('/:id', productController.updateProductById);

// delete a product by id
router.delete('/:id', productController.deleteProductById);

module.exports = router;
