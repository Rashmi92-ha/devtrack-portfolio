const problemService = require("../services/problem.service");
const { sendSuccessResponse } = require("../utils/response.util");
const { allowedProblemFields } = require("../utils/problem.util");

const createProblem = async (req, res, next) => {
  try {
    const savedProblem = await problemService.createProblem(
      req.body,
      req.user.id,
    );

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
    const problems = await problemService.getAllProblems(req.user.id);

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
    const problem = await problemService.getProblemById(
      req.params.id,
      req.user.id,
    );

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

const updateProblem = async (req, res, next) => {
  try {
    const updateData = {};

    Object.keys(req.body).forEach((field) => {
      if (allowedProblemFields.includes(field)) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const updatedProblem = await problemService.updateProblem(
      req.params.id,
      updateData,
      req.user.id,
    );

    if (!updatedProblem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Problem updated successfully",
      data: updatedProblem,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProblem = async (req, res, next) => {
  try {
    const deletedProblem = await problemService.deleteProblem(
      req.params.id,
      req.user.id,
    );

    if (!deletedProblem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Problem deleted successfully",
      data: deletedProblem,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProblem,
  getAllProblems,
  getProblemById,
  updateProblem,
  deleteProblem,
};
