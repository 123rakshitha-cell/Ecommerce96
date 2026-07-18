// Import mongoose package
const mongoose = require("mongoose");

// ========================= CART SCHEMA =========================
// This schema defines the structure of each item inside the user's cart
const cartSchema = new mongoose.Schema({

  // Stores the ObjectId of the Product
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product", // References the Product collection
    required: true,
  },

  // Stores the quantity of the selected product
  quantity: {
    type: Number,
    default: 1, // If quantity is not given, it defaults to 1
  },
});

// ========================= USER SCHEMA =========================
// This schema defines the structure of the User collection
const userSchema = new mongoose.Schema(
  {
    // Username of the user
    username: {
      type: String,
      required: true, // Username is mandatory
      unique: true, // Duplicate usernames are not allowed
    },

    // User email
    email: {
      type: String,
      required: true, // Email is mandatory
      unique: true, // Duplicate emails are not allowed
    },

    // User password
    password: {
      type: String,
      required: true, // Password is mandatory
    },

    // User role (admin or user)
    role: {
      type: String,
      enum: ["admin", "user"], // Only these two values are allowed
      default: "user", // Default role is user
    },

    // Array of cart items using the cartSchema
    cart: [cartSchema],
  },
  {
    // Automatically creates createdAt and updatedAt fields
    timestamps: true,
  }
);

// Create User model using the userSchema and export it
module.exports = mongoose.model("User", userSchema);