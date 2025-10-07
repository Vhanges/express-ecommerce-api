const Order = require("../models/Order");
const Address = require("../models/Address");
const { calculateQuotation } =  require('../services/CalculateOrderQuotation');
const Payment = require("../models/Payment");

// Get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().lean();

        if (!orders || orders.length === 0) {
            return res.status(200).json({
                message: "No orders available at the moment."
            });
        }


        return res.status(200).json({
            message: "Orders retrieved successfully",
            orders,
        });
    } catch (err) {
        return res.status(500).json({
            message: "An error occurred",
            error: err.message,
        });
    }
};

// Get specific order
exports.getOrderByID = async (req, res) => {
    const orderId = req.params.id;

    if (!orderId) return res.status(400).json({
         message: "Order ID is required"
     });

    try {
        const order = await Order.findById(orderId).lean();

        if (!order) return res.status(404).json({ message: "Order not found" });

        return res.status(200).json({ message: "Order found!", order });
    } catch (error) {
        return res.status(500).json({
            message: "An error occurred",
            error: error.message 
        });
    }
};

// Create order
exports.createOrder = async (req, res) => {
    const authenticatedUser = req.user;
    const { items, billingAddress, shippingAddress, shippingMethod, couponCode } = req.body;

    // Paymongo api to be integrated:>
    const dummyPayment = "Dummy payment";

    let billingAddressId = await checkAddress(authenticatedUser, billingAddress);
    let shippingAddressId = await checkAddress(authenticatedUser, shippingAddress);
    

    if(!billingAddressId){
        billingAddressId = await setNewAddress(authenticatedUser, billingAddress);
    }
    if(!shippingAddressId){
        shippingAddressId = await setNewAddress(authenticatedUser, shippingAddress);
    }

    try {
        
        const { items: quotatedItems, subtotal, discount, tax, shipping, total } = await calculateQuotation(items, {shippingMethod, couponCode});
        
        const order = await Order.create({
            user: authenticatedUser.id,
            items: quotatedItems,
            subtotal: subtotal,
            discount: discount,
            tax: tax,
            billingAddress: billingAddressId,
            shippingAddress: shippingAddressId,
            shipping: shipping,
            payment: dummyPayment,
            total: total,
            status: "pending",
        });

        return res.status(201).json({
            message: "Order created successfully",
            order,
        });
    } catch (err) {
        return res.status(500).json({
            message: "An error occurred",
            error: err.message,
        });
    }
};

// Update order
exports.updateOrder = async (req, res) => {
    const orderId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
        return res.status(400).json({ success: false, message: "Invalid order ID" });
    }

    const allowedUpdates = ["items", "shippingMethod", "couponCode", "status"];
    const updates = {};
    for (const key of allowedUpdates) {
        if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ success: false, message: "No valid fields provided" });
    }

    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { $set: updates },
            { new: true, runValidators: true }
        ).lean();

        if (!updatedOrder) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        return res.status(200).json({
            success: true,
            message: "Order updated successfully",
            data: updatedOrder
        });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};


// Delete order
exports.deleteOrder = async (req, res) => {
    const orderId = req.params.id;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
        return res.status(400).json({ message: "Invalid order ID format" });
    }

    try {
        const deletedOrder = await Order.findByIdAndDelete(orderId);
        if (!deletedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        return res.status(200).json({ message: "Order deleted successfully", orderId });
    } catch (err) {
        return res.status(500).json({ message: "An error occurred", error: err.message });
    }
};


async function checkAddress(user, addr) {
    const address = await Address.findOne({
        user: user,
        firstName: addr.firstName,
        lastName: addr.lastName,
        street: addr.street,
        city: addr.city,
        postalCode: addr.postalCode,
        country: addr.country,
        contactNumber: addr.contactNumber,
    })

    return address ? address._id : null;
}

async function setNewAddress(user, addr) {
    const address = await Address.create({
        user: user,
        firstName: addr.firstName,
        lastName: addr.lastName,
        street: addr.street,
        city: addr.city,
        postalCode: addr.postalCode,
        country: addr.country,
        contactNumber: addr.contactNumber,
        expireAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)
    })

    return address ? address._id : null;
}