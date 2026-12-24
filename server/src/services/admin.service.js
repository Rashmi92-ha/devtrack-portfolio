const User = require("../models/User");
const Problem = require("../models/Problem");
const Project = require("../models/Project");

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

module.exports = {
  getAdminStats,
};
