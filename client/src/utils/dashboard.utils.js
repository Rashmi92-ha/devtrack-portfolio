export const getDashboardStats = (problems = []) => {
  const solvedProblems = problems.filter(
    (problem) => problem.status === "Solved",
  );

  const easyProblems = solvedProblems.filter(
    (problem) => problem.difficulty === "Easy",
  );

  return {
    solved: solvedProblems.length,
    easy: easyProblems.length,
    projects: 8,
    streak: "7 Days",
  };
};

// Get problem distribution by difficulty
export const getProblemDistribution = (problems = []) => {
  const distribution = problems.reduce(
    (counts, problem) => {
      if (counts[problem.difficulty] !== undefined) {
        counts[problem.difficulty]++;
      }

      return counts;
    },
    {
      Easy: 0,
      Medium: 0,
      Hard: 0,
    },
  );

  return [
    { name: "Easy", value: distribution.Easy, color: "#22c55e" },
    { name: "Medium", value: distribution.Medium, color: "#f59e0b" },
    { name: "Hard", value: distribution.Hard, color: "#ef4444" },
  ];
};

// Get the latest solved problems
export const getRecentActivity = (problems = [], limit = 4) => {
  return problems
    .filter((problem) => problem.status === "Solved" && problem.solvedAt)
    .sort((a, b) => new Date(b.solvedAt) - new Date(a.solvedAt))
    .slice(0, limit);
};

// Get daily solved-problem counts for the current week
export const getCodingActivityData = (problems = []) => {
  const today = new Date();

  // Find the Monday of the current week
  const startOfWeek = new Date(today);
  const day = (today.getDay() + 6) % 7;

  startOfWeek.setDate(today.getDate() - day);
  startOfWeek.setHours(0, 0, 0, 0);

  // Create Monday-to-Sunday activity records
  const activity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);

    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      date: date.toDateString(),
      problems: 0,
    };
  });

  // Count solved problems for each day
  problems.forEach((problem) => {
    if (problem.status !== "Solved" || !problem.solvedAt) {
      return;
    }

    const solvedDate = new Date(problem.solvedAt);

    if (Number.isNaN(solvedDate.getTime())) {
      return;
    }

    const activityDay = activity.find(
      (item) => item.date === solvedDate.toDateString(),
    );

    if (activityDay) {
      activityDay.problems++;
    }
  });

  return activity;
};
