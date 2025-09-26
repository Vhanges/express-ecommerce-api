const Product = require('../models/Product');

// Get all Products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate('category', 'name');

        if(!products) {
            return res.status(404).json({message: "No products available at the moment."});
        }

        return res.status(200).json({
            message: "Products retrieved successfully",
            products: products
        });

    }
    catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })
    }
}
// Get specific Product
exports.getProductByID = async (req, res) => {
    const productId = req.params.id

    if(!productId) return res.status(400).json({ message: "Product ID is required" });

    try {
        const product = await Product.findById(productId).populate('category', 'name');

        if(!product) return res.status(404).json({message: "Product not found"})

        return res.status(200).json({
            message: "Product found!", 
            product: product
        });
    } catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })   
    }
}
// Update Product
exports.updateProduct = async (req, res) => {
    const productId = req.params.id;

    try {
        const updatedProduct = await Product.findByIdAndUpdate(productId,
            { $set: req.body},
            { new: true, runValidators: true }
        );

        
        if(!updatedProduct) return res.status(404).json({message: "Product doesn't exist"});

        return res.status(200).json({message: "Product Updated Successfully", product: updatedProduct});
    } 
    catch(err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })   
    }
}
// Create Product
exports.createProduct = async (req, res) => {
    try {
        const { name, price, description, stock, category, image } = req.body;


        const product = await Product.create(
            {
                name: name,
                price: price,
                description: description,
                stock: stock,
                category: category,
                image: image,
            });

        return res.status(201).json({
            message: "Product Created Successfully",
            product: product 
        });

    } 
    catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })   
    }
}
// Delete Product
exports.deleteProduct = async (req, res) => {
    const productId = req.params.id

    if(!productId) return res.status(400).json({ message: "Product ID is required" });

    try {
        const product = await Product.findByIdAndDelete(productId);

        if(!product) {
            return res.status(404).json({message: "Product not found."});
        }

        return res.status(200).json({
            message: "Product Deleted Successfully",
            product: product
        });

    } 
    catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })   
    }    
}