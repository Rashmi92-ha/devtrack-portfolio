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
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Problem Title */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Problem Title
        </label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="Enter problem title"
        />
      </div>

      {/* Platform */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Platform
        </label>

        <select
          name="platform"
          value={formData.platform}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="LeetCode">LeetCode</option>
          <option value="HackerRank">HackerRank</option>
          <option value="CodeChef">CodeChef</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Difficulty */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Difficulty
        </label>

        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Topic */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Topic
        </label>

        <input
          type="text"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="Arrays, Strings, Trees..."
        />
      </div>

      {/* Status */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Status
        </label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Solved">Solved</option>
        </select>
      </div>

      {/* Problem URL */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Problem URL
        </label>

        <input
          type="url"
          name="problemUrl"
          value={formData.problemUrl}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="https://leetcode.com/problems/..."
        />
      </div>

      {/* Notes */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Notes
        </label>

        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="Add your approach or observations..."
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-lg border border-slate-300 px-5 py-2 text-slate-700 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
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
