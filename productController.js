// Import the Product model to perform database operations
const Product = require("../models/Products");

// ========================= ADD PRODUCT API =========================
const addProduct = async (req, res) => {
  try {
    // Get product details from request body
    const { name, brand, description, price, stockQuantity } = req.body;

    // Check if a product with the same name already exists
    const existingProduct = await Product.findOne({ name });

    // If product already exists, return 400 Bad Request
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product already exists",
      });
    }

    // Create a new product and save it in MongoDB
    const product = await Product.create({
      name,
      brand,
      description,
      price,
      stockQuantity,
    });

    // Return success response with created product data
    res.status(201).json({
      success: true,
      message: "Product Added Successfully",
      data: product,
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================= GET ALL PRODUCTS API =========================
const getProducts = async (req, res) => {
  try {
    // Fetch all products and sort them by newest first
    const products = await Product.find().sort({ createdAt: -1 });

    // Return all products along with the total count
    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================= UPDATE PRODUCT API =========================
const updateProduct = async (req, res) => {
  try {
    // Get product id from URL parameters
    const id = req.params.id;

    // Find product using the id
    const product = await Product.findById(id);

    // If product is not found, return 404 Not Found
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    // Create an empty object to store only the fields that need updating
    const updatedFields = {};

    // Update only the fields provided by the user
    if (req.body.name) updatedFields.name = req.body.name;
    if (req.body.brand) updatedFields.brand = req.body.brand;
    if (req.body.description)
      updatedFields.description = req.body.description;
    if (req.body.price) updatedFields.price = req.body.price;
    if (req.body.stockQuantity)
      updatedFields.stockQuantity = req.body.stockQuantity;

    // Update the product and return the updated document
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updatedFields }, // Update only the specified fields
      { new: true } // Return the updated document instead of the old one
    );

    // Send success response
    res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      data: updatedProduct,
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================= DELETE PRODUCT API =========================
const deleteProduct = async (req, res) => {
  try {
    // Delete the product using the id received from URL parameters
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    // If product does not exist, return 400 response
    if (!deletedProduct) {
      return res.status(400).json({
        success: false,
        message: "Product Not Found",
      });
    }

    // Return success response after deletion
    res.status(200).json({
      success: true,
      message: "Product Deleted Successfully",
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Export all controller functions so they can be used in routes
module.exports = {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};