const Problem = require("../models/Problem");

const createProblem = async (problemData) => {
  const problem = new Problem(problemData);

  return await problem.save();
};

module.exports = {
  createProblem,
};
