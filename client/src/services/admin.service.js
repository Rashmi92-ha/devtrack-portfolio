import api from "./api";

// Get global admin analytics
export const getAdminStats = async () => {
    const response = await api.get("/api/admin/stats");
    return response.data;
};

// Get all users with optional search
export const getAllUsers = async (search = "") => {
    const response = await api.get("/api/admin/users", {
        params: { search },
    });
    return response.data;
};

// Update user role
export const updateUserRole = async (userId, role) => {
    const response = await api.patch(`/api/admin/users/${userId}/role`, {
        role,
    });
    return response.data;
};