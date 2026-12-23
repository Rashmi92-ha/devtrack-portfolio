import api, { refreshAccessToken } from "./api";

const register = async (userData) => {
  const response = await api.post("/api/auth/register", userData);
  return response.data;
};

const login = async (credentials) => {
  const response = await api.post("/api/auth/login", credentials);
  return response.data;
};

const refresh = async () => {
  return await refreshAccessToken();
};

const authService = {
  register,
  login,
  refresh,
};

export default authService;
