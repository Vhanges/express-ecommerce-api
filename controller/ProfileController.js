const User = require('../models/User');
const Address = require('../models/Address');
const Order = require('../models/Order');
    
// Get logged in user profile
exports.getProfile = async (req, res) => {
try {
    const user = await User.findById(req.user._id).select('-password');
    return res.status(200).json({
        message: 'Profile fetched sucessfully',
        data: user
    });
} catch (error) {
    return res.status(500).json({
        message: 'Error fetching profile',
        error: error.message
    });
}
}

// Update profile
exports.updateProfile = async (req, res) => {
try {
    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: { name, email } },
        { new: true, runValidators: true }
    ).select('-password');

    return res.status(200).json({
        message: 'Profile updated sucessfully',
        data: user
    });
} catch (error) {
    return res.status(500).json({
        message: 'Error updating profile',
        error: error.message
    });
}
}

// Get user addresses
exports.getAddresses = async (req, res) => {
try {
    const addresses = await Address.find({ user: req.user._id });
    return res.status(200).json({
        message: 'Address fetched sucessfully',
        data: addresses
    });
} catch (error) {
    return res.status(500).json({
        message: 'Error fetching addresses',
        error: error.message
    });
}
}
