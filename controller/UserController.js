const User = require('../models/User');
const Order = require('../models/Order');

// Get all user
exports.getAllUser = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        if(users.length === 0) return res.status(200).json({message: 'No user found', user: []});

        return res.status(200).json({
            message: 'User/s found!',
            users: users
        });
    } catch (error) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });
    }
};
// Get specific user
exports.getUserById = async (req, res) => {
    const userId = req.params.id

    if(!userId) return res.status(400).json({ message: "User ID is required" });

    try {
        const user = await User.findById(userId).select('-password')

        if(!user) return res.status(200).json({message: "No user found!", user: []});

        return res.status(200).json({
            message: "User found!",
            user: user
        });
    } catch (error) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });
    }    
};

// Create user
exports.createUser = async (req, res) => {
    const { name, email, password, role } = req.body;   
    try {

        const userExist  = await User.findOne({email});

        if(userExist) return res.status(400).json({message: "User already exist"});

        await User.create({
            name: name,
            email: email,
            password: password,
            role: role,
            },
            { runValidators: true }
        );

        return res.status(201).json({ message: "User created successfully!" });                
    }
    catch (err) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });             
    }
};

// Update user
exports.updateUser = async (req, res) => {
    const userId = req.params.id;

    if(!userId) return res.status(400).json({ message: "User ID is required" });

    try {
       
        const user = await User.findByIdAndUpdate(userId,
            { $set: req.body },
            { new: true, runValidators: true }
        ).select('-password');

        if(!user) return res.status(200).json({message: "No user found!", user:[]});

        return res.status(200).json({message: 'User account updated'});

    } catch (error) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });     
    }   
};
// Delete user
exports.deleteUser = async (req, res) => {
    const userId = req.params.id;

    if(!userId) return res.status(400).json({ message: "User ID is required" });

    try {
        await User.findByIdAndDelete(userId)

        return res.status(200).json({
            message: "User Deleted Successfully",
        });
    } catch (error) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });   
    }
};

// Get all user order
exports.getUserOrders = async (req, res) => {
    const userId = req.params.id;

    if(!userId) return res.status(400).json({ message: "User ID is required" });

    try {
        const orders = Order.findById(userId).lean();

        if(orders.length === 0) return res.status(200).json({message: 'No orders found', orders:[]});

        return res.status(200).json({message: 'Orders found!', orders: orders});
    } catch (error) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });   
    } 
};

// Get user specific order
exports.getUserOrderById = async (req, res) => {
    const { customerId, orderId } = req.params;

    if(!customerId) return res.status(400).json({ message: "Customer ID is required" });
    
    if(!orderId) return res.status(400).json({ message: "Order ID is required" });

    try {
        
        const order = await Order.findOne({ user: customerId, _id: orderId});

        if(!order) return res.status(200).json({message: 'No order found', order: []});

        return res.status(200).json({message: 'Order found!', order: order});

    } catch (error) {
        return res.status(500).json({
            message: 'An error occured',
            error: error.message
        });       
    }
};