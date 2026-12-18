import ProjectForm from "./ProjectForm";

function ProjectDialog({ project, onSubmit, onCancel, submitting, error }) {
  const isEditing = Boolean(project);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            {isEditing ? "Edit Project" : "Add New Project"}
          </h2>

          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="text-2xl text-slate-400 hover:text-slate-700"
            aria-label="Close dialog"
          >
            &times;
          </button>
        </div>

        <ProjectForm
          initialData={project}
          isEditing={isEditing}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={submitting}
        />
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}

export default ProjectDialog;
