const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables from .env file
dotenv.config();

// Connect application with MongoDB database
connectDB();

// Create Express application
const app = express();

// Middleware to parse incoming JSON data
app.use(express.json());

// Routes

// Authentication routes (login, register, etc.)
app.use("/api", require("./routes/authRoutes"));

// Cart related routes
app.use("/api/product", require("./routes/cartRoutes"));

// Admin product management routes
app.use("/api/admin", require("./routes/productRoutes"));

// Default API route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Ecommerce Backend API"
  });
});

// Define server port
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});