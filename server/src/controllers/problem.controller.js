const problemService = require("../services/problem.service");

const createProblem = async (req, res) => {
  try {
    const savedProblem = await problemService.createProblem(req.body);
    return res.status(201).json({
      success: true,
      message: "Problem created successfully",
      data: savedProblem,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = {};

      Object.keys(error.errors).forEach((field) => {
        errors[field] = error.errors[field].message;
      });

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = {
  createProblem,
};
