
import api from "./api";

// Get all projects
export const getAllProjects = async () => {
  const response = await api.get("/api/projects");
  return response.data;
};

// Get a project by ID
export const getProjectById = async (id) => {
  const response = await api.get(`/api/projects/${id}`);
  return response.data;
};

// Create a project
export const createProject = async (projectData) => {
  const response = await api.post("/api/projects", projectData);
  return response.data;
};

// Update a project
export const updateProject = async (id, updateData) => {
  const response = await api.put(`/api/projects/${id}`, updateData);
  return response.data;
};

// Delete a project
export const deleteProject = async (id) => {
  const response = await api.delete(`/api/projects/${id}`);
  return response.data;
};
