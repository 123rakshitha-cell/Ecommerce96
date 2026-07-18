// Import the User model to perform database operations
const User = require("../models/User");

// Import bcrypt for password hashing
const bcrypt = require("bcryptjs");

// Import jsonwebtoken for creating JWT tokens
const jwt = require("jsonwebtoken");


// ========================= SIGNUP API =========================
const signup = async (req, res) => {
  try {
    // Get username, email and password from request body
    const { username, email, password } = req.body;

    // Check if a user with the same email already exists
    const existingUser = await User.findOne({ email });

    // If user exists, return 400 Bad Request
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password before saving it into database
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user with encrypted password
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    // Return success response
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });

  } catch (error) {
    // Handle server/database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ========================= LOGIN API =========================
const login = async (req, res) => {
  try {
    // Get email and password from request body
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    // If user is not found, return error
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    // If password does not match
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }


    // Create JWT token after successful login
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "30m",
      }
    );


    // Login successful response with token
    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      data: user,
    });

  } catch (error) {
    // Handle server/database errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Export both controller functions so routes can use them
module.exports = {
  signup,
  login,
};