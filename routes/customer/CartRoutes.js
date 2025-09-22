const express = require('express');
const router = express.Router();
const CartController = require('../../controller/customer/CartController');
const { auth, isCustomer } = require('../../middleware/AuthMiddleware');

// Get all cart items
router.get('/', auth, isCustomer, CartController.getAllItems);
// Set new cart item
router.post('/', auth, isCustomer, CartController.setNewItem);

// Update cart item
router.put('/item/:id', auth, isCustomer, CartController.updateItem);

// Delete cart item 
router.delete('/item/:id', auth, isCustomer, CartController.deleteItem);

module.exports = router;