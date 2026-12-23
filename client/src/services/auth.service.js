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

const logout = async () => {
  const response = await api.post("/api/auth/logout");
  return response.data;
};

const authService = {
  register,
  login,
  refresh,
  logout,
};

export default authService;
