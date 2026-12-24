const { verifyAccessToken } = require("../config/jwt");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("Authentication required");
      error.statusCode = 401;
      throw error;
    }

    // Extract token
    const token = authHeader.slice(7).trim();

    if (!token) {
      const error = new Error("Authentication token is required");
      error.statusCode = 401;
      throw error;
    }

    // Verify access token
    const decoded = verifyAccessToken(token);

    // Fetch current user and role from MongoDB
    const user = await User.findById(decoded.userId).select("role");

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 401;
      throw error;
    }

    // Attach authenticated user details
    req.user = {
      id: user._id.toString(),
      role: user.role || "user",
    };

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      error.statusCode = 401;
      error.message = "Invalid or expired token";
    }

    next(error);
  }
};

const authorizeAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    const error = new Error("Access denied. Admin privileges required.");
    error.statusCode = 403;
    return next(error);
  }

  next();
};

module.exports = {
  protect,
  authorizeAdmin,
};
