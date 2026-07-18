// Import Express framework
const express = require("express");

// Create a router object to define cart-related routes
const router = express.Router();

// Import cart controller functions
// These functions contain the logic for cart operations
const {
  addToCart,
  removeFromCart,
  getCart,
} = require("../controllers/cartController");

// ========================= CART ROUTES =========================

// Add Product to Cart API
// URL: POST /api/product/addcart
// Calls addToCart function from cartController
router.post("/addcart", addToCart);

// Remove Product from Cart API
// URL: POST /api/product/removecart
// Calls removeFromCart function from cartController
router.post("/removecart", removeFromCart);

// View User Cart API
// URL: GET /api/product?userId=USER_ID
// Calls getCart function from cartController
router.get("/", getCart);

// Export router so it can be used in server.js
module.exports = router;