// Controller for user
const User = require("../models/User");

// get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// create a new user
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, isAdmin } = req.body;
    const newUser = new User({ name, email, password, isAdmin });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// get user by id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// delete user by id
exports.deleteUserById = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};

// update user by id
exports.updateUserById = async (req, res) => {
  try {
    const { name, email, password, isAdmin } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, password, isAdmin },
      { new: true },
    );
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: "Server error", err });
  }
};
