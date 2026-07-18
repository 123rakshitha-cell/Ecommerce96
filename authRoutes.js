// Import Express framework
const express = require("express");

// Create a new router object to define routes
const router = express.Router();

// Import signup and login controller functions
const {
  signup,
  login,
} = require("../controllers/authController");

// ========================= AUTH ROUTES =========================

// Signup API
// URL: POST /api/signup
// Calls the signup() function from authController
router.post("/signup", signup);

// Login API
// URL: POST /api/login
// Calls the login() function from authController
router.post("/login", login);

// Export the router so it can be used in server.js
module.exports = router;