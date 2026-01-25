// category router
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');    

// get all categories
router.get('/', categoryController.getAllCategories);

// get a single category by id
router.get('/:id', categoryController.getCategoryById);

// create a new category
router.post('/', categoryController.createCategory);

// update an existing category by id
router.put('/:id', categoryController.updateCategoryById);

// delete a category by id
router.delete('/:id', categoryController.deleteCategoryById);

module.exports = router;