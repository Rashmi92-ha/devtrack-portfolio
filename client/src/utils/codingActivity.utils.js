export const getCombinedCodingActivity = (codingActivity) => {
  if (!codingActivity) return [];

  const dailyActivity = {};

  // LeetCode daily submissions
  const leetcodeCalendar =
    codingActivity.leetcode?.calendar?.submissionCalendar || {};

  Object.entries(leetcodeCalendar).forEach(([timestamp, submissions]) => {
    const date = new Date(Number(timestamp) * 1000).toISOString().split("T")[0];

    dailyActivity[date] = {
      date,
      leetcodeSubmissions: submissions,
      githubPushEvents: 0,
    };
  });

  // GitHub recent public push events
  const githubActivity = codingActivity.github?.activity?.dailyActivity || {};

  Object.entries(githubActivity).forEach(([date, pushEvents]) => {
    if (!dailyActivity[date]) {
      dailyActivity[date] = {
        date,
        leetcodeSubmissions: 0,
        githubPushEvents: 0,
      };
    }

    dailyActivity[date].githubPushEvents = pushEvents;
  });

  return Object.values(dailyActivity).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
};
