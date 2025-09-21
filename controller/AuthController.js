const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Register Account 
exports.registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;   
    try {

        const userExist  = await User.findOne({email});

        if(userExist) return res.status(400).json({message: "Account already exist"});

        await User.create({
            name: name,
            email: email,
            password: password,
            role: role,
        },
        );

        return res.status(201).json({ message: "Account created successfully!" });                
    }
    catch (err) {
        return res.status(500).json({ message: err.message });                
    }
}
// Login Account
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({message: "Invalid Credentials"});
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return res.status(400).json({message: "Invalid Credentials"});

        const token = jwt.sign({ id: user._id}, process.env.JWT_SECRET, {expiresIn: "15m"})

        res.status(201).json({
            token,
            message: "Login successfully!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    }
    catch (err) {
        res.status(500).json({ message: err.message });                
    }
}




