import api from "./api";

// Get all coding problems
export const getAllProblems = async () => {
  const response = await api.get("/api/problems");
  return response.data;
};

// Get a coding problem by ID
export const getProblemById = async (id) => {
  const response = await api.get(`/api/problems/${id}`);
  return response.data;
};

// Create a coding problem
export const createProblem = async (problemData) => {
  const response = await api.post("/api/problems", problemData);
  return response.data;
};

// Update a coding problem
export const updateProblem = async (id, updateData) => {
  const response = await api.put(`/api/problems/${id}`, updateData);
  return response.data;
};

// Delete a coding problem
export const deleteProblem = async (id) => {
  const response = await api.delete(`/api/problems/${id}`);
  return response.data;
};
