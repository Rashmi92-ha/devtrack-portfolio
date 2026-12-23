import { Check, AlertTriangle, X } from "lucide-react";

const Dialog = ({
  isOpen,
  title,
  message,
  type = "success",
  onClose,
  onConfirm,
  confirmText = "OK",
  cancelText = "Cancel",
}) => {
  if (!isOpen) return null;

  const isConfirmation = type === "confirmation";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
      <div
        role={isConfirmation ? "dialog" : "alertdialog"}
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="w-full max-w-sm rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-2xl shadow-black/40"
      >
        {/* Dialog Icon and Close Button */}
        <div className="flex items-center justify-between">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full ${
              isConfirmation
                ? "bg-red-500/10 text-red-400"
                : "bg-emerald-500/10 text-emerald-400"
            }`}
          >
            {isConfirmation ? <AlertTriangle size={26} /> : <Check size={28} />}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-700/60 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Dialog Content */}
        <h2 id="dialog-title" className="mt-5 text-xl font-bold text-white">
          {title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-400">{message}</p>

        {/* Dialog Actions */}
        <div className="mt-7 flex justify-end gap-3">
          {isConfirmation && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-700/60 hover:text-white"
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            onClick={isConfirmation ? onConfirm : onClose}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 ${
              isConfirmation
                ? "bg-gradient-to-r from-red-600 to-rose-600 shadow-red-950/20 hover:from-red-500 hover:to-rose-500"
                : "bg-gradient-to-r from-fuchsia-600 to-purple-600 shadow-fuchsia-950/20 hover:from-fuchsia-500 hover:to-purple-500"
            }`}
          >
            {isConfirmation ? confirmText : "OK"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dialog;
