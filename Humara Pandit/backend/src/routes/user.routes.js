// src/routes/user.routes.js
// User management routes — admin only

const express = require("express");
const { getAllUsers, createUser, deleteUser } = require("../controllers/user.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

const router = express.Router();

// All user routes require admin role
router.use(protect, authorize("admin"));

// @route  GET /api/users
// @desc   List all users
router.get("/", getAllUsers);

// @route  POST /api/users
// @desc   Create a new user (astrologer or manager)
router.post("/", createUser);

// @route  DELETE /api/users/:id
// @desc   Delete a user
router.delete("/:id", deleteUser);

module.exports = router;
