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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div
        role={isConfirmation ? "dialog" : "alertdialog"}
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${
              isConfirmation
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {isConfirmation ? <AlertTriangle size={24} /> : <Check size={26} />}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <h2
          id="dialog-title"
          className="mt-4 text-xl font-semibold text-slate-800"
        >
          {title}
        </h2>

        <p className="mt-3 text-sm text-slate-600">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          {isConfirmation && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            onClick={isConfirmation ? onConfirm : onClose}
            className={`rounded-lg px-5 py-2 text-sm font-medium text-white transition ${
              isConfirmation
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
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
