const User = require("../models/User");
const Problem = require("../models/Problem");
const Project = require("../models/Project");
const mongoose = require("mongoose");

const getAdminStats = async () => {
  const totalUsers = await User.countDocuments();
  const totalProblems = await Problem.countDocuments();
  const totalProjects = await Project.countDocuments();

  // Group problems by difficulty
  const problemsByDifficulty = await Problem.aggregate([
    {
      $group: {
        _id: "$difficulty",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        difficulty: "$_id",
        count: 1,
      },
    },
  ]);

  // Group problems by status
  const problemsByStatus = await Problem.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        status: "$_id",
        count: 1,
      },
    },
  ]);

  // Group projects by status
  const projectsByStatus = await Project.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        status: "$_id",
        count: 1,
      },
    },
  ]);

  // Get user registrations from the last 6 months
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const userRegistrationTrends = await User.aggregate([
    {
      $match: {
        createdAt: { $gte: sixMonthsAgo },
      },
    },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: "$_id.month",
        count: 1,
      },
    },
  ]);

  // Group projects by category
  const projectsByCategory = await Project.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        count: 1,
      },
    },
  ]);
  return {
    totalUsers,
    totalProblems,
    totalProjects,
    problemsByDifficulty,
    problemsByStatus,
    projectsByStatus,
    userRegistrationTrends,
    projectsByCategory,
  };
};

const getAllUsers = async (search = "") => {
  const query = search
    ? {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  return await User.find(query)
    .select("name email role createdAt")
    .sort({ createdAt: -1 });
};

const updateUserRole = async (userId, role, adminId) => {
  // Validate user ID
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    const error = new Error("Invalid user ID");
    error.statusCode = 400;
    throw error;
  }

  // Validate role
  if (!["user", "admin"].includes(role)) {
    const error = new Error("Invalid role");
    error.statusCode = 400;
    throw error;
  }

  // Prevent admins from changing their own role
  if (userId === adminId) {
    const error = new Error("You cannot change your own role");
    error.statusCode = 403;
    throw error;
  }

  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  // Prevent demoting the last admin
  if (user.role === "admin" && role === "user") {
    const adminCount = await User.countDocuments({ role: "admin" });

    if (adminCount <= 1) {
      const error = new Error("Cannot demote the last admin");
      error.statusCode = 400;
      throw error;
    }
  }

  user.role = role;
  await user.save();

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
};

module.exports = {
  getAdminStats,
  getAllUsers,
  updateUserRole,
};
