// Controller: handles logic between request and database
const userModel = require("../models/userModel");

// GET /users
const getUsers = (req, res) => {
  userModel.getAllUsers((err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching users" });
    }
    res.json(results);
  });
};

// POST /users
const createUser = (req, res) => {
  const { name, email } = req.body;

  // Simple validation
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email required" });
  }

  userModel.createUser({ name, email }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error creating user" });
    }
    res.status(201).json({ message: "User created" });
  });
};

// PUT /users/:id
const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  userModel.updateUser(id, { name, email }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error updating user" });
    }
    res.json({ message: "User updated" });
  });
};

// DELETE /users/:id
const deleteUser = (req, res) => {
  const { id } = req.params;

  userModel.deleteUser(id, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting user" });
    }
    res.json({ message: "User deleted" });
  });
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser
};