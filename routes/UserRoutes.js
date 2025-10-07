const express = require('express');
const router  = express.Router();
const UserController = require('../controller/UserController');
const { auth, isCustomer, isAdmin } = require('../middleware/AuthMiddleware');


router.get("/", auth, isAdmin, UserController.getAllUser );

router.get("/:id", auth, isAdmin, UserController.getUserById);

router.post("/", auth, isAdmin, UserController.createUser);

router.put("/", auth, isAdmin, UserController.updateUser);

router.delete("/", auth, isAdmin, UserController.deleteUser);

router.get("/customer/:customerId/orders", auth, isAdmin, UserController.getUserOrders);

router.get("/customer/:customerId/orders/:orderId", auth, isAdmin, UserController.getUserOrderById);

module.exports = router