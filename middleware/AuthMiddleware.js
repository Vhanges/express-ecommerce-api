const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {

    const token = req.header("Authorization")?.replace("Bearer", "").trim();
    if(!token) return res.status(401).json({message: "No token, authorization denied"});

    try {

        // Decode given token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        /**
         *  Reminder to future self: This line is used to
         *  fetch user on mongoDB exept the password then store it to the request variable user 
         *  for the other middleware to handle
        */
        req.user = await User.findById(decoded.id).select("-password")
        
        return next();
    }
    catch(err) {
        return res.status(401).json({ message: "Invalid token", error: err.message });
    }
}

const isAdmin = (req, res, next) => {
    if(req.user && req.user.role === "admin"){
        return next();
    }
    else {
        return res.status(403).json({message: "Admin access Required"});
    }
}

const isCustomer = (req, res, next) => {
    if(req.user && req.user.role === "customer"){
        return next();
    }
    else {
        return res.status(403).json({message: "Customer access Required"});
    }
}
module.exports = { auth, isAdmin, isCustomer };