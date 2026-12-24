const adminService = require("../services/admin.service");

const getAdminStats = async (req, res, next) => {
  try {
    const stats = await adminService.getAdminStats();

    return res.status(200).json({
      success: true,
      message: "Admin analytics fetched successfully",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await adminService.getAllUsers(req.query.search);

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    const user = await adminService.updateUserRole(
      req.params.id,
      role,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      message: "User role updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getAllUsers,
  updateUserRole,
};
