// src/controllers/auth.controller.js
// Handles admin/astrologer/manager authentication

const jwt = require("jsonwebtoken");
const User = require("../models/User.model");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

/**
 * Generate a signed JWT token — includes name and role for RBAC
 */
const signToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};

/**
 * POST /api/auth/login
 * Authenticates any user (admin/astrologer/manager) and returns JWT
 */
const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      throw new ApiError(400, "Username and password are required.");
    }

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) {
      throw new ApiError(401, "Invalid credentials.");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(401, "Invalid credentials.");
    }

    const token = signToken(user);

    res.status(200).json(
      new ApiResponse(200, {
        token,
        user: {
          id: user._id,
          username: user.username,
          name: user.name,
          role: user.role,
        },
      }, "Login successful")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Returns the currently authenticated user info
 */
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) throw new ApiError(404, "User not found.");
    res.status(200).json(new ApiResponse(200, user, "User fetched successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = { login, getMe };
