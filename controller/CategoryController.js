const Category = require('../models/Category');
const buildTree = require('../utils/categoryTreeBuilder');
const { getCache, setCache, invalidateCache } = require('../utils/categoryCache');

// Get all category
exports.getAllCategory = async (req, res) => {
    try {

        const cachedCategory = getCache();
        if(cachedCategory){
            return res.status(200).json({message: "Categories fetched sucessfully", categories: cachedCategory});
        }

        const categories = await Category.find().lean();

        if(!categories) {
            return res.status(404).json({message: "Categories not found."});
        }

        const formattedCategories = buildTree(categories);
        setCache(formattedCategories);

        return res.status(200).json({message: "Categories fetched sucessfully", categories: formattedCategories});

    } catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })    
    }
}

// Get specific category
exports.getSpecificCategory = async (req, res) => {
    try {
        const categoryId = req.params.id;
        const category = await Category.findById(categoryId);

        if(!category) {
            return res.status(404).json({message: "Category not found."});
        }

        return res.status(200).json({message: "Category fetched sucessfully", category: category});
    } catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })                  
    }   
}

exports.createParentCategory = async (req, res) => {
    try {
        const categoryName = req.body.categoryName;
        
        const categoryExist = await Category.findOne({ name: categoryName });

        if(categoryExist) return res.status(400).json({message: "Category already exist"});

        const newCategory = await Category.create({
            name: categoryName,
            parentCategory: null 
        });

        return res.status(201).json({message: "New category created sucessfully", newCategory: newCategory});

    } catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error: error.message
        })   
    }    
}

// Create sub category
exports.createSubCategory = async (req, res) => {
    try {
        const categoryName = req.body.categoryName;
        const parentCategory = req.body.parentCategory;
        
        const categoryExist = await Category.findOne({ name: categoryName });

        if(categoryExist) return res.status(400).json({message: "Category already exist"});

        const newCategory = await Category.create({
            name: categoryName,
            parentCategory: parentCategory 
        });

        return res.status(201).json({message: "New category created sucessfully", newCategory: newCategory});

    } catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error: error.message
        })   
    }    
}

// Update category
exports.updateCategory = async (req, res) => {
    try {
        const categoryId = req.params.id;
        const categoryName = req.body.categoryName;
        const category = await Category.findByIdAndUpdate(categoryId, {
            $set: {
                name: categoryName
            }
        }, { new: true });

        if(!category) {
            return res.status(404).json({message: "Category not found."});
        }

        return res.status(200).json({message: "Category deleted sucessfully", category: category});
    } catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })                  
    }  
}

// Delete category
exports.deleteCategory = async (req, res) => {
    try {
        const categoryId = req.params.id;
        const category = await Category.findByIdAndDelete(categoryId);

        if(!category) {
            return res.status(404).json({message: "Category not found."});
        }

        return res.status(200).json({message: "Category deleted sucessfully", category: category});
    } catch (err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })                  
    }    
}
