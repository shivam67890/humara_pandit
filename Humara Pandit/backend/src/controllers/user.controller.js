// src/controllers/user.controller.js
// User management — admin only

const User = require("../models/User.model");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

/**
 * GET /api/users
 * List all users (excluding passwords)
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.status(200).json(new ApiResponse(200, users, "Users fetched successfully"));
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/users
 * Create a new user (astrologer or manager)
 * Admin cannot be created via API — only via seeder
 */
const createUser = async (req, res, next) => {
  try {
    const { name, username, password, role } = req.body;

    if (!name || !username || !password || !role) {
      throw new ApiError(400, "name, username, password, and role are required.");
    }

    if (!["astrologer", "manager"].includes(role)) {
      throw new ApiError(400, 'Role must be "astrologer" or "manager".');
    }

    const existing = await User.findOne({ username: username.toLowerCase() });
    if (existing) {
      throw new ApiError(409, "Username already taken. Please choose another.");
    }

    const user = await User.create({ name, username, password, role });

    res.status(201).json(
      new ApiResponse(201, {
        id: user._id,
        name: user.name,
        username: user.username,
        role: user.role,
        createdAt: user.createdAt,
      }, "User created successfully")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/users/:id
 * Delete a user — cannot delete yourself or other admins
 */
const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      throw new ApiError(400, "You cannot delete your own account.");
    }

    const user = await User.findById(req.params.id);
    if (!user) throw new ApiError(404, "User not found.");

    if (user.role === "admin") {
      throw new ApiError(403, "Admin accounts cannot be deleted via the UI.");
    }

    await user.deleteOne();

    res.status(200).json(new ApiResponse(200, null, "User deleted successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, createUser, deleteUser };
