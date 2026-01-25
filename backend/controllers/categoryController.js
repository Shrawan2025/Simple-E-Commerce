// Controller for category
const Category = require("../models/Category");

// get all categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// create a new category
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const newCategory = new Category({ name });
    await newCategory.save();
    res.status(201).json(newCategory);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// get category by id
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    res.status(200).json(category);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// delete category by id
exports.deleteCategoryById = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// update category by id
exports.updateCategoryById = async (req, res) => {
  try {
    const { name } = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true },
    );
    res.status(200).json(updatedCategory);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};
