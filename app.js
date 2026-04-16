// Application entry point
const express = require("express");
require("dotenv").config();

const app = express();
const userRoutes = require("./routes/userRoutes");

// Middleware for parsing JSON
app.use(express.json());

// Use routes
app.use("/api", userRoutes);

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});