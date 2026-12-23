import { useState } from "react";
import {
  FolderKanban,
  ExternalLink,
  Pencil,
  Trash2,
  GitBranch,
} from "lucide-react";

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
    return <p className="text-slate-400">Loading projects...</p>;
  }

  if (error) {
    return <p className="text-red-400">{error}</p>;
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            My Projects
          </h1>

          <p className="mt-2 text-slate-400">
            Manage and showcase your development projects.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormError("");
            setEditingProject(null);
            setShowDialog(true);
          }}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-fuchsia-900/20 transition hover:-translate-y-0.5 hover:from-fuchsia-500 hover:to-purple-500"
        >
          <FolderKanban size={18} />
          Add Project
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
      <div className="flex items-center gap-3 rounded-2xl border border-slate-700/70 bg-[#111827] p-5">
        <div className="rounded-xl bg-purple-500/10 p-3">
          <FolderKanban size={24} className="text-purple-400" />
        </div>

        <div>
          <p className="text-sm text-slate-400">Total Projects</p>
          <p className="mt-1 text-2xl font-bold text-white">
            {projects.length}
          </p>
        </div>
      </div>

      {/* Project Cards */}
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] py-16 text-center">
          <FolderKanban size={42} className="mx-auto mb-4 text-slate-500" />

          <h2 className="text-lg font-semibold text-white">No projects yet</h2>

          <p className="mt-2 text-sm text-slate-400">
            Start by adding your first development project!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project._id}
              className="group flex min-w-0 flex-col rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/40 hover:shadow-fuchsia-950/20"
            >
              {/* Project Heading */}
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-semibold text-white">
                  {project.name}
                </h2>

                <span className="shrink-0 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {project.description}
              </p>

              {/* Category */}
              <p className="mt-4 text-sm text-slate-300">
                <span className="font-medium text-slate-400">Category:</span>{" "}
                {project.category}
              </p>

              {/* Technologies */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology, index) => (
                  <span
                    key={`${technology}-${index}`}
                    className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-6 flex flex-wrap gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
                  >
                    <GitBranch size={16} />
                    GitHub
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-fuchsia-400 transition hover:text-fuchsia-300"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>

              {/* Actions */}
              <div className="mt-auto mt-6 flex gap-3 border-t border-slate-700/60 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProject(project);
                    setShowDialog(true);
                    setFormError("");
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-500/30 px-4 py-2.5 text-sm font-medium text-cyan-400 transition hover:bg-cyan-500/10"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDeletingProject(project);
                    setDeleteError("");
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  <Trash2 size={15} />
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
