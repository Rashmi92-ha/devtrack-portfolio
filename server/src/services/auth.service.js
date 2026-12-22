const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateAccessToken } = require("../config/jwt");

const registerUser = async (userData) => {
  const normalizedEmail = userData.email.trim().toLowerCase();

  // Check whether the email already exists
  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(userData.password, 12);

  // Create a new user
  const user = new User({
    name: userData.name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  try {
    return await user.save();
  } catch (error) {
    // Handle duplicate email caused by simultaneous registrations
    if (error.code === 11000) {
      const duplicateError = new Error("Email already registered");
      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    throw error;
  }
};

const loginUser = async (email, password) => {
  // Find user by email and explicitly include password
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Compare entered password with stored hash
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Generate access token
  const accessToken = generateAccessToken(user._id.toString());

  // Return user details without password
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    accessToken,
  };
};

module.exports = {
  registerUser,
  loginUser,
};
