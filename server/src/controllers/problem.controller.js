const problemService = require("../services/problem.service");
const { sendSuccessResponse } = require("../utils/response.util");

const createProblem = async (req, res, next) => {
  try {
    const savedProblem = await problemService.createProblem(req.body);

    return sendSuccessResponse(res, {
      statusCode: 201,
      message: "Problem created successfully",
      data: savedProblem,
    });
  } catch (error) {
    next(error);
  }
};

const getAllProblems = async (req, res, next) => {
  try {
    const problems = await problemService.getAllProblems();

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Problems fetched successfully",
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProblem,
  getAllProblems,
};
