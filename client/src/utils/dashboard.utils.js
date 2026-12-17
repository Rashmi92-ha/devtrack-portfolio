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
