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

module.exports = {
  getAdminStats,
};
