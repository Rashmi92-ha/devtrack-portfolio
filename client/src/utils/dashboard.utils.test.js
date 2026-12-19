import { describe, it, expect, vi, afterEach } from "vitest";

import {
  getProblemDistribution,
  getRecentActivity,
  getDashboardStats,
  getCurrentStreak,
  getCodingActivityData,
} from "./dashboard.utils";

// Reset fake timers after every test
afterEach(() => {
  vi.useRealTimers();
});

// ==========================================
// getProblemDistribution
// ==========================================

describe("getProblemDistribution", () => {
  it("should return the correct problem distribution", () => {
    const problems = [
      { difficulty: "Easy" },
      { difficulty: "Easy" },
      { difficulty: "Medium" },
      { difficulty: "Hard" },
      { difficulty: "Hard" },
      { difficulty: "Hard" },
    ];

    const result = getProblemDistribution(problems);

    expect(result).toEqual([
      { name: "Easy", value: 2, color: "#22c55e" },
      { name: "Medium", value: 1, color: "#f59e0b" },
      { name: "Hard", value: 3, color: "#ef4444" },
    ]);
  });

  it("should return zero for all difficulties when no problems exist", () => {
    const result = getProblemDistribution([]);

    expect(result).toEqual([
      { name: "Easy", value: 0, color: "#22c55e" },
      { name: "Medium", value: 0, color: "#f59e0b" },
      { name: "Hard", value: 0, color: "#ef4444" },
    ]);
  });

  it("should ignore problems with unsupported difficulty levels", () => {
    const problems = [
      { difficulty: "Easy" },
      { difficulty: "Unknown" },
      { difficulty: "Medium" },
    ];

    const result = getProblemDistribution(problems);

    expect(result).toEqual([
      { name: "Easy", value: 1, color: "#22c55e" },
      { name: "Medium", value: 1, color: "#f59e0b" },
      { name: "Hard", value: 0, color: "#ef4444" },
    ]);
  });
});

// ==========================================
// getRecentActivity
// ==========================================

describe("getRecentActivity", () => {
  it("should return solved problems sorted by latest date", () => {
    const problems = [
      {
        title: "Two Sum",
        status: "Solved",
        solvedAt: "2026-12-15T10:00:00Z",
      },
      {
        title: "Binary Search",
        status: "Solved",
        solvedAt: "2026-12-18T10:00:00Z",
      },
      {
        title: "Valid Parentheses",
        status: "Solved",
        solvedAt: "2026-12-16T10:00:00Z",
      },
    ];

    const result = getRecentActivity(problems);

    expect(result.map((problem) => problem.title)).toEqual([
      "Binary Search",
      "Valid Parentheses",
      "Two Sum",
    ]);
  });

  it("should exclude unsolved problems", () => {
    const problems = [
      {
        title: "Two Sum",
        status: "Solved",
        solvedAt: "2026-12-18T10:00:00Z",
      },
      {
        title: "Binary Search",
        status: "In Progress",
        solvedAt: null,
      },
    ];

    const result = getRecentActivity(problems);

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Two Sum");
  });

  it("should return only the requested number of problems", () => {
    const problems = Array.from({ length: 6 }, (_, index) => ({
      title: `Problem ${index + 1}`,
      status: "Solved",
      solvedAt: `2026-12-${String(index + 10).padStart(2, "0")}T10:00:00Z`,
    }));

    const result = getRecentActivity(problems, 3);

    expect(result).toHaveLength(3);
  });
});

// ==========================================
// getDashboardStats
// ==========================================

describe("getDashboardStats", () => {
  it("should return the correct number of solved problems", () => {
    const problems = [
      { status: "Solved", difficulty: "Easy" },
      { status: "Solved", difficulty: "Medium" },
      { status: "In Progress", difficulty: "Hard" },
      { status: "To Do", difficulty: "Easy" },
    ];

    const result = getDashboardStats(problems, []);

    expect(result.solved).toBe(2);
  });

  it("should return the correct number of Easy solved problems", () => {
    const problems = [
      { status: "Solved", difficulty: "Easy" },
      { status: "Solved", difficulty: "Medium" },
      { status: "Solved", difficulty: "Easy" },
      { status: "In Progress", difficulty: "Easy" },
    ];

    const result = getDashboardStats(problems, []);

    expect(result.easy).toBe(2);
  });

  it("should return the correct number of projects", () => {
    const projects = [
      { name: "DevTrack" },
      { name: "AI Chatbot" },
      { name: "Portfolio Website" },
    ];

    const result = getDashboardStats([], projects);

    expect(result.projects).toBe(3);
  });

  it("should display Day for a one-day streak", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        difficulty: "Easy",
        solvedAt: new Date(2026, 11, 19, 10).toISOString(),
      },
    ];

    const result = getDashboardStats(problems, []);

    expect(result.streak).toBe("1 Day");
  });
});

// ==========================================
// getCurrentStreak
// ==========================================

describe("getCurrentStreak", () => {
  it("should return zero when there are no solved problems", () => {
    expect(getCurrentStreak([])).toBe(0);
  });

  it("should return zero when the latest solved date is older than yesterday", () => {
    const problems = [
      {
        status: "Solved",
        solvedAt: new Date(2020, 0, 1, 10).toISOString(),
      },
    ];

    expect(getCurrentStreak(problems)).toBe(0);
  });

  it("should ignore problems with invalid solved dates", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        solvedAt: "invalid-date",
      },
    ];

    expect(getCurrentStreak(problems)).toBe(0);
  });

  it("should stop counting when there is a gap between solved days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 19, 10).toISOString(),
      },
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 18, 10).toISOString(),
      },
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 16, 10).toISOString(),
      },
    ];

    expect(getCurrentStreak(problems)).toBe(2);
  });
});

// ==========================================
// getCurrentStreak - Consecutive Days
// ==========================================

describe("getCurrentStreak consecutive days", () => {
  it("should count consecutive solved days including today", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 19, 10).toISOString(),
      },
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 18, 10).toISOString(),
      },
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 17, 10).toISOString(),
      },
    ];

    expect(getCurrentStreak(problems)).toBe(3);
  });

  it("should count yesterday as an active streak", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 18, 10).toISOString(),
      },
    ];

    expect(getCurrentStreak(problems)).toBe(1);
  });
});

// ==========================================
// getCodingActivityData
// ==========================================

describe("getCodingActivityData", () => {
  it("should return seven days of activity", () => {
    const result = getCodingActivityData([]);

    expect(result).toHaveLength(7);
    expect(result[0]).toHaveProperty("day");
    expect(result[0]).toHaveProperty("date");
    expect(result[0]).toHaveProperty("problems");
  });

  it("should initialize every day's problem count to zero", () => {
    const result = getCodingActivityData([]);

    result.forEach((day) => {
      expect(day.problems).toBe(0);
    });
  });

  it("should count solved problems for the current week", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 19, 10).toISOString(),
      },
      {
        status: "Solved",
        solvedAt: new Date(2026, 11, 18, 10).toISOString(),
      },
      {
        status: "In Progress",
        solvedAt: new Date(2026, 11, 19, 11).toISOString(),
      },
    ];

    const result = getCodingActivityData(problems);

    expect(result[4].problems).toBe(1);
    expect(result[5].problems).toBe(1);
  });

  it("should ignore problems with invalid solved dates", () => {
    const problems = [
      {
        status: "Solved",
        solvedAt: "invalid-date",
      },
    ];

    const result = getCodingActivityData(problems);

    result.forEach((day) => {
      expect(day.problems).toBe(0);
    });
  });

  it("should ignore solved problems outside the current week", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 19, 12, 0, 0));

    const problems = [
      {
        status: "Solved",
        solvedAt: new Date(2026, 10, 1, 10).toISOString(),
      },
    ];

    const result = getCodingActivityData(problems);

    result.forEach((day) => {
      expect(day.problems).toBe(0);
    });
  });
});
