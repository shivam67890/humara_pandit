// src/middleware/auth.middleware.js
// JWT verification + role-based authorization middleware

const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");

/**
 * protect — Verifies the JWT token from the Authorization header.
 * Attaches decoded user payload to req.user.
 */
const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Access denied. No token provided.");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // { id, username, name, role }
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return next(new ApiError(401, "Invalid token."));
    }
    if (error.name === "TokenExpiredError") {
      return next(new ApiError(401, "Token has expired."));
    }
    next(error);
  }
};

/**
 * authorize — Restricts access to specific roles.
 * Must be used AFTER protect middleware.
 *
 * @param  {...string} roles - Allowed roles (e.g., 'admin', 'manager')
 * @example router.delete('/:id', protect, authorize('admin'), deleteConsultation)
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Access denied. Required role: ${roles.join(" or ")}. Your role: ${req.user.role}.`
        )
      );
    }
    next();
  };
};

module.exports = { protect, authorize };
