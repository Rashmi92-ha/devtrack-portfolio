const { verifyAccessToken } = require("../config/jwt");

const protect = (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Check whether token exists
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

    // Verify token
    const decoded = verifyAccessToken(token);

    // Attach authenticated user ID
    req.user = {
      id: decoded.userId,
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

module.exports = {
  protect,
};
