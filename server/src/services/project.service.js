const Project = require("../models/Project");

// Create a project
const createProject = async (projectData) => {
  const project = new Project(projectData);

  return await project.save();
};

// Get all projects
const getAllProjects = async () => {
  return await Project.find();
};

// Get a project by ID
const getProjectById = async (id) => {
  return await Project.findById(id);
};

// Update a project
const updateProject = async (id, updateData) => {
  return await Project.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

// Delete a project
const deleteProject = async (id) => {
  return await Project.findByIdAndDelete(id);
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
