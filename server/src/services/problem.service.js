const Problem = require("../models/Problem");

const createProblem = async (problemData) => {
  const problem = new Problem(problemData);

  return await problem.save();
};

const getAllProblems = async () => {
  return await Problem.find();
};

module.exports = {
  createProblem,
  getAllProblems,
};
