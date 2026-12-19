import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "./api";

import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "./project.service";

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

describe("getAllProjects", () => {
  it("should fetch all projects successfully", async () => {
    const mockProjects = [
      {
        _id: "1",
        name: "DevTrack",
        category: "Full Stack",
        status: "In Progress",
      },
      {
        _id: "2",
        name: "AI Chatbot",
        category: "AI",
        status: "Completed",
      },
    ];

    api.get.mockResolvedValue({
      data: mockProjects,
    });

    const result = await getAllProjects();

    expect(api.get).toHaveBeenCalledWith("/projects");
    expect(result).toEqual(mockProjects);
  });
});

describe("getProjectById", () => {
  it("should fetch a project by ID successfully", async () => {
    const projectId = "123";

    const mockProject = {
      _id: projectId,
      name: "DevTrack",
      description: "Personal Portfolio and Coding Tracker",
      category: "Full Stack",
      status: "In Progress",
    };

    api.get.mockResolvedValue({
      data: mockProject,
    });

    const result = await getProjectById(projectId);

    expect(api.get).toHaveBeenCalledWith(`/projects/${projectId}`);
    expect(result).toEqual(mockProject);
  });
});

describe("createProject", () => {
  it("should create a new project successfully", async () => {
    const projectData = {
      name: "DevTrack",
      description: "Personal Portfolio and Coding Tracker",
      technologies: ["React", "Node.js", "MongoDB"],
      category: "Full Stack",
      status: "In Progress",
      githubUrl: "https://github.com/Rashmi92-ha/devtrack-portfolio",
      liveUrl: "https://devtra.netlify.app",
    };

    const mockResponse = {
      _id: "456",
      ...projectData,
    };

    api.post.mockResolvedValue({
      data: mockResponse,
    });

    const result = await createProject(projectData);

    expect(api.post).toHaveBeenCalledWith("/projects", projectData);
    expect(result).toEqual(mockResponse);
  });
});

describe("updateProject", () => {
  it("should update an existing project successfully", async () => {
    const projectId = "123";

    const updateData = {
      name: "DevTrack V2",
      description: "Updated Personal Portfolio and Coding Tracker",
      status: "Completed",
    };

    const mockResponse = {
      _id: projectId,
      ...updateData,
    };

    api.put.mockResolvedValue({
      data: mockResponse,
    });

    const result = await updateProject(projectId, updateData);

    expect(api.put).toHaveBeenCalledWith(`/projects/${projectId}`, updateData);

    expect(result).toEqual(mockResponse);
  });
});

describe("deleteProject", () => {
  it("should delete a project successfully", async () => {
    const projectId = "123";

    const mockResponse = {
      message: "Project deleted successfully",
    };

    api.delete.mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteProject(projectId);

    expect(api.delete).toHaveBeenCalledWith(`/projects/${projectId}`);
    expect(result).toEqual(mockResponse);
  });
});

describe("API error handling", () => {
  it("should propagate API errors when fetching projects fails", async () => {
    const mockError = new Error("Network Error");

    api.get.mockRejectedValue(mockError);

    await expect(getAllProjects()).rejects.toThrow("Network Error");

    expect(api.get).toHaveBeenCalledWith("/projects");
  });
});
