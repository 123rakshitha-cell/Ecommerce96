// Import mongoose package to create schema and model
const mongoose = require("mongoose");

// Create Product Schema (defines the structure of Product documents)
const productSchema = new mongoose.Schema(
  {
    // Product name (required)
    name: {
      type: String,
      required: true,
    },

    // Product brand (required)
    brand: {
      type: String,
      required: true,
    },

    // Product description (optional)
    description: {
      type: String,
    },

    // Product price (required)
    price: {
      type: Number,
      required: true,
    },

    // Available stock quantity (required)
    stockQuantity: {
      type: Number,
      required: true,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// Create Product model using the schema and export it
module.exports = mongoose.model("Product", productSchema);