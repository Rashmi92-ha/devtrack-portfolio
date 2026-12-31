const LEETCODE_API_URL = process.env.LEETCODE_API_URL;
const LEETCODE_USERNAME = process.env.LEETCODE_USERNAME;

const fetchLeetCodeStats = async () => {
  if (!LEETCODE_API_URL || !LEETCODE_USERNAME) {
    throw new Error("LeetCode configuration is missing");
  }

  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const response = await fetch(LEETCODE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "DevTrack Portfolio",
    },
    body: JSON.stringify({
      query,
      variables: {
        username: LEETCODE_USERNAME,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode API request failed: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  const user = result.data?.matchedUser;

  if (!user) {
    throw new Error("LeetCode user not found");
  }

  const solvedStats = user.submitStats.acSubmissionNum;

  const getCount = (difficulty) =>
    solvedStats.find((item) => item.difficulty === difficulty)?.count || 0;

  return {
    username: user.username,
    ranking: user.profile.ranking,
    totalSolved: getCount("All"),
    easySolved: getCount("Easy"),
    mediumSolved: getCount("Medium"),
    hardSolved: getCount("Hard"),
    profileUrl: `https://leetcode.com/u/${user.username}/`,
  };
};

const fetchLeetCodeCalendar = async (year = new Date().getFullYear()) => {
  if (!LEETCODE_API_URL || !LEETCODE_USERNAME) {
    throw new Error("LeetCode configuration is missing");
  }

  const query = `
    query userProfileCalendar($username: String!, $year: Int) {
      matchedUser(username: $username) {
        userCalendar(year: $year) {
          streak
          totalActiveDays
          submissionCalendar
        }
      }
    }
  `;

  const response = await fetch(LEETCODE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "DevTrack Portfolio",
      Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
    },
    body: JSON.stringify({
      query,
      variables: {
        username: LEETCODE_USERNAME,
        year,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode calendar request failed: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  const calendar = result.data?.matchedUser?.userCalendar;

  if (!calendar) {
    throw new Error("LeetCode calendar not available");
  }

  return {
    streak: calendar.streak,
    totalActiveDays: calendar.totalActiveDays,
    submissionCalendar: JSON.parse(calendar.submissionCalendar || "{}"),
  };
};

module.exports = {
  fetchLeetCodeStats,
  fetchLeetCodeCalendar,
};
