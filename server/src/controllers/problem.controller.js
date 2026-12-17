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

const getProblemById = async (req, res, next) => {
  try {
    const problem = await problemService.getProblemById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Problem fetched successfully",
      data: problem,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProblem,
  getAllProblems,
  getProblemById,
};
