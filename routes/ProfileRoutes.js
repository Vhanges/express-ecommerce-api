const express = require('express');
const router = express.Router();
const OrderController = require('../../controller/customer/OrderController');
const { auth, isCustomer } = require('../middleware/AuthMiddleware');

// Get all Orders 
router.get('/', auth, isCustomer, OrderController.getAllOrders);
// Create new Order 
router.post('/', auth, isCustomer, OrderController.createOrder);

// Get specific Order 
router.get('/:id', auth, isCustomer, OrderController.getOrderByID);

// Update Order  
// router.put('/:id', auth, isCustomer, OrderController.delete);

module.exports = router;