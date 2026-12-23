import { useEffect, useState } from "react";

const initialFormData = {
  title: "",
  platform: "LeetCode",
  difficulty: "Easy",
  topic: "",
  status: "To Do",
  problemUrl: "",
  notes: "",
};

const fieldClass =
  "w-full rounded-xl border border-slate-700 bg-[#0B1020] p-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20";

const labelClass = "mb-2 block text-sm font-medium text-slate-300";

function ProblemForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitting,
  isEditing = false,
}) {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        platform: initialData.platform || "LeetCode",
        difficulty: initialData.difficulty || "Easy",
        topic: initialData.topic || "",
        status: initialData.status || "To Do",
        problemUrl: initialData.problemUrl || "",
        notes: initialData.notes || "",
      });
    } else {
      setFormData(initialFormData);
    }
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Problem Title */}
      <div>
        <label className={labelClass}>Problem Title</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className={fieldClass}
          placeholder="Enter problem title"
        />
      </div>

      {/* Platform and Difficulty */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Platform</label>

          <select
            name="platform"
            value={formData.platform}
            onChange={handleChange}
            className={fieldClass}
          >
            <option value="LeetCode">LeetCode</option>
            <option value="HackerRank">HackerRank</option>
            <option value="CodeChef">CodeChef</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Difficulty</label>

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className={fieldClass}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Topic */}
      <div>
        <label className={labelClass}>Topic</label>

        <input
          type="text"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          className={fieldClass}
          placeholder="Arrays, Strings, Trees..."
        />
      </div>

      {/* Status */}
      <div>
        <label className={labelClass}>Status</label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className={fieldClass}
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Solved">Solved</option>
        </select>
      </div>

      {/* Problem URL */}
      <div>
        <label className={labelClass}>Problem URL</label>

        <input
          type="url"
          name="problemUrl"
          value={formData.problemUrl}
          onChange={handleChange}
          className={fieldClass}
          placeholder="https://leetcode.com/problems/..."
        />
      </div>

      {/* Notes */}
      <div>
        <label className={labelClass}>Notes</label>

        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          className={fieldClass}
          placeholder="Add your approach or observations..."
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-slate-700 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-xl border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/20 transition hover:from-fuchsia-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting
            ? "Saving..."
            : isEditing
              ? "Update Problem"
              : "Save Problem"}
        </button>
      </div>
    </form>
  );
}

export default ProblemForm;
