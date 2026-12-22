const projectService = require("../services/project.service");
const { sendSuccessResponse } = require("../utils/response.util");
const { allowedProjectFields } = require("../utils/project.util");

// Create a project
const createProject = async (req, res, next) => {
  try {
    const savedProject = await projectService.createProject(
      req.body,
      req.user.id,
    );

    return sendSuccessResponse(res, {
      statusCode: 201,
      message: "Project created successfully",
      data: savedProject,
    });
  } catch (error) {
    next(error);
  }
};

// Get all projects
const getAllProjects = async (req, res, next) => {
  try {
    const projects = await projectService.getAllProjects(req.user.id);

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Projects fetched successfully",
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

// Get a project by ID
const getProjectById = async (req, res, next) => {
  try {
    const project = await projectService.getProjectById(
      req.params.id,
      req.user.id,
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Project fetched successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// Update a project
const updateProject = async (req, res, next) => {
  try {
    const updateData = {};

    Object.keys(req.body).forEach((field) => {
      if (allowedProjectFields.includes(field)) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const updatedProject = await projectService.updateProject(
      req.params.id,
      updateData,
      req.user.id,
    );

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Project updated successfully",
      data: updatedProject,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a project
const deleteProject = async (req, res, next) => {
  try {
    const deletedProject = await projectService.deleteProject(
      req.params.id,
      req.user.id,
    );

    if (!deletedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Project deleted successfully",
      data: deletedProject,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
