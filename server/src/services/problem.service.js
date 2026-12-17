const Problem = require("../models/Problem");

const createProblem = async (problemData) => {
  const problem = new Problem(problemData);

  return await problem.save();
};

const getAllProblems = async () => {
  return await Problem.find();
};

const getProblemById = async (id) => {
  return await Problem.findById(id);
};

const updateProblem = async (id, updateData) => {
  return await Problem.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

const deleteProblem = async (id) => {
  return await Problem.findByIdAndDelete(id);
};

module.exports = {
  createProblem,
  getAllProblems,
  getProblemById,
  updateProblem,
  deleteProblem,
};
