import api from "./api";

export const sendContactMessage = async (payload) => {
  const response = await api.post("/api/contact", payload);
  return response.data;
};
