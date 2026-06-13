// src/routes/auth.routes.js
// Authentication routes

const express = require("express");
const { login, getMe } = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// @route  POST /api/auth/login
// @desc   Login admin user
// @access Public
router.post("/login", login);

// @route  GET /api/auth/me
// @desc   Get current logged-in user
// @access Private
router.get("/me", protect, getMe);

module.exports = router;
