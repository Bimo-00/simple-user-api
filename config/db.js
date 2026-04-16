// Import MySQL library
const mysql = require("mysql2");

// Load environment variables
require("dotenv").config();

// Create database connection using environment variable
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

// Connect to MySQL database
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// Export connection
module.exports = db;