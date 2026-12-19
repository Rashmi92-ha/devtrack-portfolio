import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";

import {
  getGitHubProfile,
  getGitHubRepositories,
} from "../services/github.service";

import useGitHub from "./useGitHub";

vi.mock("../services/github.service", () => ({
  getGitHubProfile: vi.fn(),
  getGitHubRepositories: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("useGitHub", () => {
  it("should initialize with default state", () => {
    getGitHubProfile.mockReturnValue(new Promise(() => {}));
    getGitHubRepositories.mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useGitHub("Rashmi92-ha"));

    expect(result.current.profile).toBe(null);
    expect(result.current.repositories).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe("");
  });

  it("should fetch GitHub profile and repositories successfully", async () => {
    const mockProfile = {
      login: "Rashmi92-ha",
      name: "Rashmi",
      public_repos: 17,
    };

    const mockRepositories = [
      {
        id: 1,
        name: "devtrack-portfolio",
      },
      {
        id: 2,
        name: "ai-document-qa-chatbot",
      },
    ];

    getGitHubProfile.mockResolvedValue(mockProfile);
    getGitHubRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useGitHub("Rashmi92-ha"));

    await waitFor(() => {
      expect(result.current.profile).toEqual(mockProfile);
      expect(result.current.repositories).toEqual(mockRepositories);
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe("");

    expect(getGitHubProfile).toHaveBeenCalledWith("Rashmi92-ha");
    expect(getGitHubRepositories).toHaveBeenCalledWith("Rashmi92-ha");
  });
  it("should not fetch data when username is empty", async () => {
    const { result } = renderHook(() => useGitHub(""));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.profile).toBe(null);
    expect(result.current.repositories).toEqual([]);
    expect(result.current.error).toBe("");

    expect(getGitHubProfile).not.toHaveBeenCalled();
    expect(getGitHubRepositories).not.toHaveBeenCalled();
  });
  it("should handle GitHub 404 error correctly", async () => {
    const mockError = {
      response: {
        status: 404,
      },
    };

    getGitHubProfile.mockRejectedValue(mockError);
    getGitHubRepositories.mockResolvedValue([]);

    const { result } = renderHook(() => useGitHub("invalid-user"));

    await waitFor(() => {
      expect(result.current.error).toBe(
        "GitHub user not found. Please check the username.",
      );
    });

    expect(result.current.profile).toBe(null);
    expect(result.current.repositories).toEqual([]);
    expect(result.current.loading).toBe(false);
  });
  it("should handle GitHub 403 rate-limit error correctly", async () => {
    const mockError = {
      response: {
        status: 403,
      },
    };

    getGitHubProfile.mockResolvedValue({
      login: "Rashmi92-ha",
    });

    getGitHubRepositories.mockRejectedValue(mockError);

    const { result } = renderHook(() => useGitHub("Rashmi92-ha"));

    await waitFor(() => {
      expect(result.current.error).toBe(
        "GitHub API rate limit exceeded. Please try again later.",
      );
    });

    expect(result.current.profile).toBe(null);
    expect(result.current.repositories).toEqual([]);
    expect(result.current.loading).toBe(false);
  });
  it("should handle generic API errors correctly", async () => {
    getGitHubProfile.mockRejectedValue(new Error("Network Error"));
    getGitHubRepositories.mockResolvedValue([]);

    const { result } = renderHook(() => useGitHub("Rashmi92-ha"));

    await waitFor(() => {
      expect(result.current.error).toBe(
        "Unable to fetch GitHub data. Please try again.",
      );
    });

    expect(result.current.profile).toBe(null);
    expect(result.current.repositories).toEqual([]);
    expect(result.current.loading).toBe(false);
  });
  it("should trim whitespace from username before fetching data", async () => {
    const mockProfile = {
      login: "Rashmi92-ha",
    };

    const mockRepositories = [{ id: 1, name: "devtrack-portfolio" }];

    getGitHubProfile.mockResolvedValue(mockProfile);
    getGitHubRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useGitHub("  Rashmi92-ha  "));

    await waitFor(() => {
      expect(result.current.profile).toEqual(mockProfile);
    });

    expect(getGitHubProfile).toHaveBeenCalledWith("Rashmi92-ha");
    expect(getGitHubRepositories).toHaveBeenCalledWith("Rashmi92-ha");
  });
  it("should refetch GitHub data when refetchGitHubData is called", async () => {
    const initialProfile = {
      login: "Rashmi92-ha",
      public_repos: 17,
    };

    const updatedProfile = {
      login: "Rashmi92-ha",
      public_repos: 18,
    };

    const initialRepositories = [{ id: 1, name: "devtrack-portfolio" }];

    const updatedRepositories = [
      { id: 1, name: "devtrack-portfolio" },
      { id: 2, name: "new-project" },
    ];

    getGitHubProfile
      .mockResolvedValueOnce(initialProfile)
      .mockResolvedValueOnce(updatedProfile);

    getGitHubRepositories
      .mockResolvedValueOnce(initialRepositories)
      .mockResolvedValueOnce(updatedRepositories);

    const { result } = renderHook(() => useGitHub("Rashmi92-ha"));

    await waitFor(() => {
      expect(result.current.profile).toEqual(initialProfile);
    });

    await act(async () => {
      await result.current.refetchGitHubData();
    });

    await waitFor(() => {
      expect(result.current.profile).toEqual(updatedProfile);
      expect(result.current.repositories).toEqual(updatedRepositories);
    });

    expect(getGitHubProfile).toHaveBeenCalledTimes(2);
    expect(getGitHubRepositories).toHaveBeenCalledTimes(2);
    expect(result.current.loading).toBe(false);
  });
});
