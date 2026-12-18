import ProblemForm from "./ProblemForm";

function ProblemDialog({ problem, onSubmit, onCancel, submitting, error }) {
  const isEditing = Boolean(problem);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        {/* Dialog Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            {isEditing ? "Edit Problem" : "Add New Problem"}
          </h2>

          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="text-2xl text-slate-400 hover:text-slate-700 disabled:opacity-50"
            aria-label="Close dialog"
          >
            &times;
          </button>
        </div>

        {/* API Error */}
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

        {/* Problem Form */}
        <ProblemForm
          initialData={problem}
          isEditing={isEditing}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={submitting}
        />
      </div>
    </div>
  );
}

export default ProblemDialog;
