// Import User model to access user collection in MongoDB
const User = require("../models/User");

// Import Product model to access product collection in MongoDB
const Product = require("../models/Products");

// ========================= ADD TO CART API =========================
const addToCart = async (req, res) => {
  try {
    // Get userId, productId and quantity from request body
    const { userId, productId, quantity } = req.body;

    // Validate that userId and productId are provided
    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: "userId and productId are required",
      });
    }

    // Find the user by ID and populate product details inside the cart
    const user = await User.findById(userId).populate("cart.product");

    // If user is not found, return 404
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Find the product by productId
    const product = await Product.findById(productId);

    // If product does not exist, return 404
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check whether the product already exists in the user's cart
    const existingItem = user.cart.find(
      (item) => item.product._id.toString() === productId
    );

    // If product already exists, increase its quantity
    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      // Otherwise, add the product as a new cart item
      user.cart.push({
        product: productId,
        quantity: quantity || 1,
      });
    }

    // Save the updated user document in MongoDB
    await user.save();

    // Fetch updated cart with complete product details
    const updatedUser = await User.findById(userId).populate("cart.product");

    // Return success response with updated cart
    res.status(201).json({
      success: true,
      message: "Product added to cart",
      cart: updatedUser.cart,
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================= REMOVE FROM CART API =========================
const removeFromCart = async (req, res) => {
  try {
    // Get userId and productId from request body
    const { userId, productId } = req.body;

    // Validate required fields
    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: "userId and productId are required",
      });
    }

    // Find the user by ID
    const user = await User.findById(userId);

    // If user does not exist, return 404
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Remove the selected product from the cart using filter()
    user.cart = user.cart.filter(
      (item) => item.product.toString() !== productId
    );

    // Save the updated cart
    await user.save();

    // Fetch updated cart with populated product details
    const updatedUser = await User.findById(userId).populate("cart.product");

    // Return success response
    res.status(201).json({
      success: true,
      message: "Product removed from cart",
      cart: updatedUser.cart,
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================= VIEW CART API =========================
const getCart = async (req, res) => {
  try {
    // Get userId from query parameters
    const { userId } = req.query;

    // Find the user and populate product details in the cart
    const user = await User.findById(userId).populate("cart.product");

    // If user does not exist, return 404
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Return the user's cart
    res.status(200).json({
      success: true,
      cart: user.cart,
    });
  } catch (error) {
    // Handle server or database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Export all cart controller functions so they can be used in routes
module.exports = {
  addToCart,
  removeFromCart,
  getCart,
};