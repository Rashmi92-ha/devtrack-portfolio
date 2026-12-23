import { AlertTriangle } from "lucide-react";

function DeleteProblemDialog({
  problem,
  onConfirm,
  onCancel,
  deleting,
  error,
}) {
  if (!problem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#111827] p-6 shadow-2xl shadow-black/40">
        {/* Warning Icon */}
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
          <AlertTriangle size={25} className="text-red-400" />
        </div>

        {/* Dialog Content */}
        <h2 className="text-xl font-semibold text-white">Delete Problem?</h2>

        <p className="mt-3 text-sm leading-6 text-slate-300">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-white">{problem.title}</span>?
        </p>

        <p className="mt-2 text-sm text-red-400">
          This action cannot be undone.
        </p>

        {/* API Error */}
        {error && (
          <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Actions */}
        <div className="mt-7 flex justify-end gap-3 border-t border-slate-700 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete Problem"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteProblemDialog;
