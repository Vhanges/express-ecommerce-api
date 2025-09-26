const express = require('express');
const router = express.Router();
const ProductController = require('../controller/ProductController');
const { auth, isAdmin } = require('../middleware/AuthMiddleware');

// Get all products
router.get('/', ProductController.getAllProducts);

// Get Specific product
router.get('/:id', ProductController.getProductByID);

// Create product
router.post('/', auth, isAdmin, ProductController.createProduct);

// Update product
router.put('/:id', auth, isAdmin, ProductController.updateProduct);

// Delete product
router.delete('/:id', auth, isAdmin, ProductController.deleteProduct);

module.exports = router;