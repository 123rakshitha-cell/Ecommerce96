const express = require("express");
const router = express.Router();

// Import product controller functions
const {
  addProduct,       // Function to add a new product
  getProducts,      // Function to get all products
  updateProduct,    // Function to update an existing product
  deleteProduct,    // Function to delete a product
} = require("../controllers/productController");

// Route to add a new product
router.post("/addproduct", addProduct);

// Route to get all products
router.get("/getproduct", getProducts);

// Route to update a product using product ID
router.put("/updateproduct/:id", updateProduct);

// Route to delete a product using product ID
router.delete("/deleteproduct/:id", deleteProduct);

// Export router to use in server.js
module.exports = router;