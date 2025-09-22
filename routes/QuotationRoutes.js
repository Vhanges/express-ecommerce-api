const express = require('express');
const router = express.Router();
const QuotationController = require('../controller/QuotationController');
const { auth, isAdmin, isCustomer } = require('../middleware/AuthMiddleware');

router.post('/order', auth, QuotationController.getOrderQuotation);

module.exports = router;