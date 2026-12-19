import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "./api";

import {
  getAllProblems,
  getProblemById,
  createProblem,
  updateProblem,
  deleteProblem,
} from "./problem.service";

// Mock Axios API instance
vi.mock("./api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("getAllProblems", () => {
  it("should fetch all coding problems successfully", async () => {
    const mockProblems = [
      {
        _id: "1",
        title: "Two Sum",
        difficulty: "Easy",
        status: "Solved",
      },
      {
        _id: "2",
        title: "Binary Search",
        difficulty: "Medium",
        status: "In Progress",
      },
    ];

    api.get.mockResolvedValue({
      data: mockProblems,
    });

    const result = await getAllProblems();

    expect(api.get).toHaveBeenCalledWith("/problems");
    expect(result).toEqual(mockProblems);
  });
});

describe("getProblemById", () => {
  it("should fetch a coding problem by ID successfully", async () => {
    const problemId = "123";

    const mockProblem = {
      _id: problemId,
      title: "Two Sum",
      difficulty: "Easy",
      status: "Solved",
    };

    api.get.mockResolvedValue({
      data: mockProblem,
    });

    const result = await getProblemById(problemId);

    expect(api.get).toHaveBeenCalledWith(`/problems/${problemId}`);
    expect(result).toEqual(mockProblem);
  });
});

describe("createProblem", () => {
  it("should create a new coding problem successfully", async () => {
    const problemData = {
      title: "Valid Parentheses",
      platform: "LeetCode",
      difficulty: "Easy",
      topic: "Stack",
      status: "To Do",
      problemUrl: "https://leetcode.com/problems/valid-parentheses/",
      notes: "Practice stack operations",
    };

    const mockResponse = {
      _id: "456",
      ...problemData,
    };

    api.post.mockResolvedValue({
      data: mockResponse,
    });

    const result = await createProblem(problemData);

    expect(api.post).toHaveBeenCalledWith("/problems", problemData);
    expect(result).toEqual(mockResponse);
  });
});

describe("updateProblem", () => {
  it("should update an existing coding problem successfully", async () => {
    const problemId = "123";

    const updateData = {
      title: "Two Sum - Updated",
      difficulty: "Medium",
      status: "Solved",
    };

    const mockResponse = {
      _id: problemId,
      ...updateData,
    };

    api.put.mockResolvedValue({
      data: mockResponse,
    });

    const result = await updateProblem(problemId, updateData);

    expect(api.put).toHaveBeenCalledWith(`/problems/${problemId}`, updateData);

    expect(result).toEqual(mockResponse);
  });
});

describe("deleteProblem", () => {
  it("should delete a coding problem successfully", async () => {
    const problemId = "123";

    const mockResponse = {
      message: "Problem deleted successfully",
    };

    api.delete.mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteProblem(problemId);

    expect(api.delete).toHaveBeenCalledWith(`/problems/${problemId}`);
    expect(result).toEqual(mockResponse);
  });
});

describe("API error handling", () => {
  it("should propagate API errors when fetching problems fails", async () => {
    const mockError = new Error("Network Error");

    api.get.mockRejectedValue(mockError);

    await expect(getAllProblems()).rejects.toThrow("Network Error");

    expect(api.get).toHaveBeenCalledWith("/problems");
  });
});
