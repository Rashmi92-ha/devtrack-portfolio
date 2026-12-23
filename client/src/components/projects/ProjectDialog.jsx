import { FolderKanban, X } from "lucide-react";
import ProjectForm from "./ProjectForm";

function ProjectDialog({ project, onSubmit, onCancel, submitting, error }) {
  const isEditing = Boolean(project);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#111827] p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-slate-700 pb-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-fuchsia-500/10 p-3">
              <FolderKanban size={23} className="text-fuchsia-400" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                {isEditing ? "Edit Project" : "Add New Project"}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {isEditing
                  ? "Update your project details."
                  : "Add a new project to your developer portfolio."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
            aria-label="Close dialog"
          >
            <X size={22} />
          </button>
        </div>

        {/* API Error */}
        {error && (
          <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <ProjectForm
          initialData={project}
          isEditing={isEditing}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={submitting}
        />
      </div>
    </div>
  );
}

export default ProjectDialog;
