const Project = require("../models/Project");

// Create a project
const createProject = async (projectData, userId) => {
  const project = new Project({
    ...projectData,
    user: userId,
  });

  return await project.save();
};

// Get all projects
const getAllProjects = async (userId) => {
  return await Project.find({ user: userId });
};

// Get a project by ID
const getProjectById = async (id, userId) => {
  return await Project.findOne({
    _id: id,
    user: userId,
  });
};

// Update a project
const updateProject = async (id, updateData, userId) => {
  return await Project.findOneAndUpdate({ _id: id, user: userId }, updateData, {
    new: true,
    runValidators: true,
  });
};

// Delete a project
const deleteProject = async (id, userId) => {
  return await Project.findOneAndDelete({
    _id: id,
    user: userId,
  });
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
