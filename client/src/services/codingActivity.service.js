import api from "./api";

export const getCodingActivity = async () => {
  const response = await api.get("/api/coding-activity");

  return response.data.data;
};
