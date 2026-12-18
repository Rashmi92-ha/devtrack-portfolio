import { useState } from "react";

import useProjects from "../hooks/useProjects";
import {
  createProject,
  updateProject,
  deleteProject,
} from "../services/project.service";
import ProjectDialog from "../components/projects/ProjectDialog";
import DeleteProjectDialog from "../components/projects/DeleteProjectDialog";

function Projects() {
  const { projects, loading, error, refetchProjects } = useProjects();

  const [showDialog, setShowDialog] = useState(false);
  const [deletingProject, setDeletingProject] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingProject, setEditingProject] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const handleCreateProject = async (projectData) => {
    try {
      setSubmitting(true);
      setFormError("");

      await createProject(projectData);

      await refetchProjects();

      setShowDialog(false);
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to create project.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateProject = async (projectData) => {
    try {
      setSubmitting(true);
      setFormError("");

      await updateProject(editingProject._id, projectData);

      await refetchProjects();

      setShowDialog(false);
      setEditingProject(null);
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to update project.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!deletingProject) return;

    try {
      setDeleting(true);
      setDeleteError("");

      await deleteProject(deletingProject._id);
      await refetchProjects();

      setDeletingProject(null);
    } catch (error) {
      console.error("Error deleting project:", error);

      setDeleteError(
        error.response?.data?.message || "Unable to delete project.",
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <p className="text-slate-500">Loading projects...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Projects</h1>

          <p className="mt-2 text-slate-500">
            Manage and showcase your development projects.
          </p>
        </div>

        <button
          onClick={() => {
            setFormError("");
            setEditingProject(null);
            setShowDialog(true);
          }}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          + Add Project
        </button>
      </div>

      {/* Add / Edit Project Dialog */}
      {showDialog && (
        <ProjectDialog
          project={editingProject}
          onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
          onCancel={() => {
            setShowDialog(false);
            setEditingProject(null);
            setFormError("");
          }}
          submitting={submitting}
          error={formError}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingProject && (
        <DeleteProjectDialog
          project={deletingProject}
          onConfirm={handleDeleteProject}
          onCancel={() => {
            setDeletingProject(null);
            setDeleteError("");
          }}
          deleting={deleting}
          error={deleteError}
        />
      )}

      {/* Project Count */}
      <p className="text-slate-600">Total Projects: {projects.length}</p>

      {/* Project Cards */}
      {projects.length === 0 ? (
        <p className="text-slate-500">
          No projects found. Start by adding your first project!
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project._id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold text-slate-800">
                  {project.name}
                </h2>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
                  {project.status}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                {project.description}
              </p>

              <p className="mt-4 text-sm font-medium text-slate-700">
                Category: {project.category}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology, index) => (
                  <span
                    key={`${technology}-${index}`}
                    className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    GitHub
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-green-600 hover:underline"
                  >
                    Live Demo
                  </a>
                )}
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    setEditingProject(project);
                    setShowDialog(true);
                    setFormError("");
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setDeletingProject(project);
                    setFormError("");
                  }}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;
