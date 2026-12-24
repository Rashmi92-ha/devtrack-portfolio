const User = require("../models/User");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require("../config/jwt");

const jwt = require("jsonwebtoken");

const registerUser = async (userData) => {
  const normalizedEmail = userData.email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(userData.password, 12);

  const user = new User({
    name: userData.name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  try {
    return await user.save();
  } catch (error) {
    if (error.code === 11000) {
      const duplicateError = new Error("Email already registered");
      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    throw error;
  }
};

const loginUser = async (email, password) => {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const userId = user._id.toString();

  // Generate access token
  const accessToken = generateAccessToken(userId);

  // Generate a unique refresh-token session ID
  const tokenId = crypto.randomUUID();

  // Generate refresh token
  const refreshToken = generateRefreshToken(userId, tokenId);

  // Hash refresh token before storing it
  const tokenHash = await bcrypt.hash(refreshToken, 12);

  // Calculate refresh-token expiry
  const decodedToken = require("jsonwebtoken").decode(refreshToken);
  const expiresAt = new Date(decodedToken.exp * 1000);

  // Store refresh-token information
  user.refreshTokens.push({
    tokenId,
    tokenHash,
    expiresAt,
  });

  await user.save();

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role || "user",
    },
    accessToken,
    refreshToken,
  };
};

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    const error = new Error("Refresh token is required");
    error.statusCode = 401;
    throw error;
  }

  let decodedToken;

  try {
    decodedToken = verifyRefreshToken(refreshToken);
  } catch (error) {
    const authError = new Error("Invalid or expired refresh token");
    authError.statusCode = 401;
    throw authError;
  }

  const { userId, tokenId } = decodedToken;

  if (!userId || !tokenId) {
    const error = new Error("Invalid refresh token");
    error.statusCode = 401;
    throw error;
  }

  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 401;
    throw error;
  }

  // Find the matching refresh-token hash
  const tokenIndex = user.refreshTokens.findIndex(
    (token) => token.tokenId === tokenId,
  );

  if (tokenIndex === -1) {
    const error = new Error("Refresh token is revoked or invalid");
    error.statusCode = 401;
    throw error;
  }

  const storedToken = user.refreshTokens[tokenIndex];

  if (storedToken.expiresAt <= new Date()) {
    user.refreshTokens.splice(tokenIndex, 1);
    await user.save();

    const error = new Error("Refresh token has expired");
    error.statusCode = 401;
    throw error;
  }

  const isTokenValid = await bcrypt.compare(
    refreshToken,
    storedToken.tokenHash,
  );

  if (!isTokenValid) {
    const error = new Error("Invalid refresh token");
    error.statusCode = 401;
    throw error;
  }

  // Generate rotated refresh token
  const newTokenId = crypto.randomUUID();
  const newRefreshToken = generateRefreshToken(userId, newTokenId);

  const newTokenHash = await bcrypt.hash(newRefreshToken, 12);

  const newDecodedToken = jwt.decode(newRefreshToken);

  const newExpiresAt = new Date(newDecodedToken.exp * 1000);

  // Replace the old refresh-token session
  user.refreshTokens.splice(tokenIndex, 1);

  user.refreshTokens.push({
    tokenId: newTokenId,
    tokenHash: newTokenHash,
    expiresAt: newExpiresAt,
  });

  await user.save();

  const newAccessToken = generateAccessToken(userId);

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role || "user",
    },
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

const logoutUser = async (refreshToken) => {
  if (!refreshToken) {
    return;
  }

  let decodedToken;

  try {
    decodedToken = verifyRefreshToken(refreshToken);
  } catch (error) {
    // Invalid or expired tokens cannot be used to access a session.
    return;
  }

  const { userId, tokenId } = decodedToken;

  if (!userId || !tokenId) {
    return;
  }

  await User.updateOne(
    { _id: userId },
    {
      $pull: {
        refreshTokens: { tokenId },
      },
    },
  );
};

module.exports = {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
};
