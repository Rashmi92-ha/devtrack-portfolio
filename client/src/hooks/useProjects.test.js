import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { getAllProjects } from "../services/project.service";
import useProjects from "./useProjects";

vi.mock("../services/project.service", () => ({
  getAllProjects: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("useProjects", () => {
  it("should initialize with empty projects and loading state", () => {
    getAllProjects.mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useProjects());

    expect(result.current.projects).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe("");
  });
  it("should fetch and store projects successfully", async () => {
    const mockProjects = [
      {
        _id: "1",
        name: "DevTrack",
        category: "Full Stack",
        status: "In Progress",
      },
      {
        _id: "2",
        name: "AI Document QA Chatbot",
        category: "AI/ML",
        status: "Completed",
      },
    ];

    getAllProjects.mockResolvedValue({
      data: mockProjects,
    });

    const { result } = renderHook(() => useProjects());

    await waitFor(() => {
      expect(result.current.projects).toEqual(mockProjects);
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe("");
    expect(getAllProjects).toHaveBeenCalledTimes(1);
  });
  it("should handle API errors correctly", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    getAllProjects.mockRejectedValue(new Error("Network Error"));

    const { result } = renderHook(() => useProjects());

    await waitFor(() => {
      expect(result.current.error).toBe("Unable to fetch projects.");
    });

    expect(result.current.projects).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(consoleErrorSpy).toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });
  it("should refetch projects when refetchProjects is called", async () => {
    const initialProjects = [
      { _id: "1", name: "DevTrack", status: "In Progress" },
    ];

    const updatedProjects = [
      { _id: "1", name: "DevTrack", status: "In Progress" },
      { _id: "2", name: "AI Document QA Chatbot", status: "Completed" },
    ];

    getAllProjects
      .mockResolvedValueOnce({ data: initialProjects })
      .mockResolvedValueOnce({ data: updatedProjects });

    const { result } = renderHook(() => useProjects());

    await waitFor(() => {
      expect(result.current.projects).toEqual(initialProjects);
    });

    await act(async () => {
      await result.current.refetchProjects();
    });

    await waitFor(() => {
      expect(result.current.projects).toEqual(updatedProjects);
    });

    expect(getAllProjects).toHaveBeenCalledTimes(2);
    expect(result.current.loading).toBe(false);
  });
});
