const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// General Routes
app.use('/api/products', require('./routes/ProductRoutes'));
app.use('/api/category', require('./routes/CategoryRoutes'));
app.use('/api/auth', require('./routes/AuthRoutes'));
app.use('/api/quotation', require('./routes/QuotationRoutes'));


// Admin Routes
app.use('/api/admin/user', require('./routes/admin/UserRoutes.js'));
app.use('/api/admin/orders', require('./routes/admin/OrderRoutes.js'));

// Customer Routes
app.use('/api/customer/cart', require('./routes/customer/CartRoutes.js'));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the E-Commerce API" });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

