const {
  fetchGitHubProfile,
  fetchGitHubActivity,
} = require("../services/github.service");

const {
  fetchLeetCodeStats,
  fetchLeetCodeCalendar,
} = require("../services/leetcode.service");

const getCodingActivity = async (req, res, next) => {
  try {
    const [github, githubActivity, leetcode, leetcodeCalendar] =
      await Promise.all([
        fetchGitHubProfile(),
        fetchGitHubActivity(),
        fetchLeetCodeStats(),
        fetchLeetCodeCalendar(),
      ]);

    return res.status(200).json({
      success: true,
      message: "Coding activity fetched successfully",
      data: {
        github: {
          ...github,
          activity: githubActivity,
        },
        leetcode: {
          ...leetcode,
          calendar: leetcodeCalendar,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCodingActivity,
};
