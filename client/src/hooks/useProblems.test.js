import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { getAllProblems } from "../services/problem.service";
import useProblems from "./useProblems";

vi.mock("../services/problem.service", () => ({
  getAllProblems: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("useProblems", () => {
  it("should initialize with empty problems and loading state", () => {
    getAllProblems.mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useProblems());

    expect(result.current.problems).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe("");
  });
  it("should fetch and store problems successfully", async () => {
    const mockProblems = [
      {
        _id: "1",
        title: "Two Sum",
        difficulty: "Easy",
        status: "Solved",
      },
      {
        _id: "2",
        title: "Reverse String",
        difficulty: "Easy",
        status: "To Do",
      },
    ];

    getAllProblems.mockResolvedValue({
      data: mockProblems,
    });

    const { result } = renderHook(() => useProblems());

    await waitFor(() => {
      expect(result.current.problems).toEqual(mockProblems);
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe("");
    expect(getAllProblems).toHaveBeenCalledTimes(1);
  });

  it("should handle API errors correctly", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    getAllProblems.mockRejectedValue(new Error("Network Error"));

    const { result } = renderHook(() => useProblems());

    await waitFor(() => {
      expect(result.current.error).toBe("Unable to fetch coding problems.");
    });

    expect(result.current.problems).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(consoleErrorSpy).toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });

  it("should refetch problems when refetchProblems is called", async () => {
    const initialProblems = [
      { _id: "1", title: "Two Sum", difficulty: "Easy" },
    ];

    const updatedProblems = [
      { _id: "1", title: "Two Sum", difficulty: "Easy" },
      { _id: "2", title: "Reverse String", difficulty: "Easy" },
    ];

    getAllProblems
      .mockResolvedValueOnce({ data: initialProblems })
      .mockResolvedValueOnce({ data: updatedProblems });

    const { result } = renderHook(() => useProblems());

    await waitFor(() => {
      expect(result.current.problems).toEqual(initialProblems);
    });

    await act(async () => {
      await result.current.refetchProblems();
    });

    await waitFor(() => {
      expect(result.current.problems).toEqual(updatedProblems);
    });

    expect(getAllProblems).toHaveBeenCalledTimes(2);
    expect(result.current.loading).toBe(false);
  });
});
