const express = require('express');
const router = express.Router();
const { auth, isAdmin, isCustomer } = require('../middleware/AuthMiddleware');
const CategoryController = require('../controller/CategoryController');

// Get all category 
router.get('/', auth, CategoryController.getAllCategory);
// Get specic category
router.get('/:id', auth, CategoryController.getSpecificCategory);
// Create parent category
router.post('/parent', auth, CategoryController.createParentCategory);
// Create sub category
router.post('/sub-category', auth, CategoryController.createSubCategory);
// Update category
router.put('/:id', auth, CategoryController.updateCategory);
// Delete category
router.delete('/:id', auth, CategoryController.deleteCategory);

module.exports = router;