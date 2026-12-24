import api from "./api";

// Get global admin analytics
export const getAdminStats = async () => {
  const response = await api.get("/api/admin/stats");
  return response.data;
};
