// Import database connection
const db = require("../config/db");

// Get all users from database
const getAllUsers = (callback) => {
  db.query("SELECT * FROM users", callback);
};

// Create new user
const createUser = (data, callback) => {
  const query = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(query, [data.name, data.email], callback);
};

// Update user by ID
const updateUser = (id, data, callback) => {
  const query = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(query, [data.name, data.email, id], callback);
};

// Delete user by ID
const deleteUser = (id, callback) => {
  db.query("DELETE FROM users WHERE id = ?", [id], callback);
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser
};