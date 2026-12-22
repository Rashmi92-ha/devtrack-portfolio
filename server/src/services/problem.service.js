const Problem = require("../models/Problem");

const createProblem = async (problemData, userId) => {
  const problem = new Problem({
    ...problemData,
    user: userId,
  });

  return await problem.save();
};

const getAllProblems = async (userId) => {
  return await Problem.find({ user: userId });
};

const getProblemById = async (id, userId) => {
  return await Problem.findOne({
    _id: id,
    user: userId,
  });
};

const updateProblem = async (id, updateData, userId) => {
  return await Problem.findOneAndUpdate({ _id: id, user: userId }, updateData, {
    new: true,
    runValidators: true,
  });
};

const deleteProblem = async (id, userId) => {
  return await Problem.findOneAndDelete({
    _id: id,
    user: userId,
  });
};

module.exports = {
  createProblem,
  getAllProblems,
  getProblemById,
  updateProblem,
  deleteProblem,
};
