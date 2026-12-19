import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";

const { mockGet } = vi.hoisted(() => ({
  mockGet: vi.fn(),
}));

vi.mock("axios", () => ({
  default: {
    create: vi.fn(() => ({
      get: mockGet,
    })),
  },
}));

import { getGitHubProfile, getGitHubRepositories } from "./github.service";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("getGitHubProfile", () => {
  it("should fetch and return GitHub user profile", async () => {
    const mockProfile = {
      login: "Rashmi92-ha",
      name: "Rashmi",
      public_repos: 17,
    };

    mockGet.mockResolvedValue({
      data: mockProfile,
    });

    const result = await getGitHubProfile("Rashmi92-ha");

    expect(mockGet).toHaveBeenCalledWith("/users/Rashmi92-ha");
    expect(result).toEqual(mockProfile);
  });
});

describe("getGitHubRepositories", () => {
  it("should fetch and return GitHub repositories", async () => {
    const mockRepositories = [
      {
        id: 1,
        name: "devtrack-portfolio",
        html_url: "https://github.com/Rashmi92-ha/devtrack-portfolio",
      },
      {
        id: 2,
        name: "ai-document-qa-chatbot",
        html_url: "https://github.com/Rashmi92-ha/ai-document-qa-chatbot",
      },
    ];

    mockGet.mockResolvedValue({
      data: mockRepositories,
    });

    const result = await getGitHubRepositories("Rashmi92-ha");

    expect(mockGet).toHaveBeenCalledWith("/users/Rashmi92-ha/repos", {
      params: {
        sort: "updated",
        per_page: 100,
      },
    });

    expect(result).toEqual(mockRepositories);
  });
});

describe("API error handling", () => {
  it("should propagate errors when fetching GitHub profile fails", async () => {
    const mockError = new Error("GitHub API Error");

    mockGet.mockRejectedValue(mockError);

    await expect(getGitHubProfile("invalid-user")).rejects.toThrow(
      "GitHub API Error",
    );

    expect(mockGet).toHaveBeenCalledWith("/users/invalid-user");
  });

  it("should propagate errors when fetching GitHub repositories fails", async () => {
    const mockError = new Error("Network Error");

    mockGet.mockRejectedValue(mockError);

    await expect(getGitHubRepositories("Rashmi92-ha")).rejects.toThrow(
      "Network Error",
    );

    expect(mockGet).toHaveBeenCalledWith("/users/Rashmi92-ha/repos", {
      params: {
        sort: "updated",
        per_page: 100,
      },
    });
  });
});
