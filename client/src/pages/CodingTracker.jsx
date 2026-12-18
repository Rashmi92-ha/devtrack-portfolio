import { useState } from "react";
import useProblems from "../hooks/useProblems";
import {
  createProblem,
  updateProblem,
  deleteProblem,
} from "../services/problem.service";
import ProblemDialog from "../components/problems/ProblemDialog";
import DeleteProblemDialog from "../components/problems/DeleteProblemDialog";

function CodingTracker() {
  const { problems, loading, error, refetchProblems } = useProblems();
  const [searchTerm, setSearchTerm] = useState("");
  const [platformFilter, setPlatformFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  // Problem dialog states
  const [showDialog, setShowDialog] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [deletingProblem, setDeletingProblem] = useState(null);

  // API operation states
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Error states
  const [formError, setFormError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  // Open Add Problem dialog
  const handleAddProblem = () => {
    setEditingProblem(null);
    setFormError("");
    setShowDialog(true);
  };

  // Open Edit Problem dialog
  const handleEditProblem = (problem) => {
    setEditingProblem(problem);
    setFormError("");
    setShowDialog(true);
  };

  // Create or Update Problem
  const handleSubmitProblem = async (formData) => {
    try {
      setSubmitting(true);
      setFormError("");

      const payload = {
        ...formData,
        solvedAt:
          formData.status === "Solved"
            ? editingProblem?.solvedAt || new Date().toISOString()
            : null,
      };

      if (editingProblem) {
        await updateProblem(editingProblem._id, payload);
      } else {
        await createProblem(payload);
      }

      setShowDialog(false);
      setEditingProblem(null);

      await refetchProblems();
    } catch (error) {
      console.error("Error saving problem:", error);
      setFormError(
        error.response?.data?.message || "Unable to save the problem.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Open Delete confirmation dialog
  const handleDeleteClick = (problem) => {
    setDeletingProblem(problem);
    setDeleteError("");
  };

  // Delete Problem
  const handleConfirmDelete = async () => {
    try {
      setDeleting(true);
      setDeleteError("");

      await deleteProblem(deletingProblem._id);

      setDeletingProblem(null);

      await refetchProblems();
    } catch (error) {
      console.error("Error deleting problem:", error);
      setDeleteError(
        error.response?.data?.message || "Unable to delete the problem.",
      );
    } finally {
      setDeleting(false);
    }
  };

  // Close dialogs
  const handleCloseDialog = () => {
    if (submitting) return;

    setShowDialog(false);
    setEditingProblem(null);
    setFormError("");
  };

  const handleCloseDeleteDialog = () => {
    if (deleting) return;

    setDeletingProblem(null);
    setDeleteError("");
  };
  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPlatform =
      platformFilter === "All" || problem.platform === platformFilter;

    const matchesDifficulty =
      difficultyFilter === "All" || problem.difficulty === difficultyFilter;

    const matchesStatus =
      statusFilter === "All" || problem.status === statusFilter;

    return (
      matchesSearch && matchesPlatform && matchesDifficulty && matchesStatus
    );
  });

  if (loading) {
    return <p className="text-slate-500">Loading coding problems...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Coding Tracker</h1>

          <p className="mt-2 text-slate-500">
            Track and manage your coding practice.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddProblem}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Problem
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total Problems</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800">
            {problems.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Solved</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {problems.filter((problem) => problem.status === "Solved").length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">In Progress</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {
              problems.filter((problem) => problem.status === "In Progress")
                .length
            }
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">To Do</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-600">
            {problems.filter((problem) => problem.status === "To Do").length}
          </h2>
        </div>
      </div>
      {/* Problems Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-800">
            Coding Problems
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your tracked coding challenges.
          </p>
          {/* Search and Filters */}
          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {/* Search */}
            <input
              type="text"
              placeholder="Search problems..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
            />

            {/* Platform Filter */}
            <select
              value={platformFilter}
              onChange={(event) => setPlatformFilter(event.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
            >
              <option value="All">All Platforms</option>
              <option value="LeetCode">LeetCode</option>
              <option value="HackerRank">HackerRank</option>
              <option value="CodeChef">CodeChef</option>
              <option value="Other">Other</option>
            </select>

            {/* Difficulty Filter */}
            <select
              value={difficultyFilter}
              onChange={(event) => setDifficultyFilter(event.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Solved">Solved</option>
            </select>
          </div>
        </div>

        {filteredProblems.length === 0 ? (
          <p className="text-slate-500">No matching coding problems found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-4 py-3">Problem</th>
                  <th className="px-4 py-3">Platform</th>
                  <th className="px-4 py-3">Difficulty</th>
                  <th className="px-4 py-3">Topic</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Solved Date</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProblems.map((problem) => (
                  <tr
                    key={problem._id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-medium text-slate-800">
                      {problem.problemUrl ? (
                        <a
                          href={problem.problemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {problem.title}
                        </a>
                      ) : (
                        problem.title
                      )}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {problem.platform}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {problem.difficulty}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {problem.topic || "-"}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {problem.status}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {problem.solvedAt
                        ? new Date(problem.solvedAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleEditProblem(problem)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteClick(problem)}
                          className="font-medium text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Problem Dialog */}
      {showDialog && (
        <ProblemDialog
          problem={editingProblem}
          onSubmit={handleSubmitProblem}
          onCancel={handleCloseDialog}
          submitting={submitting}
          error={formError}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingProblem && (
        <DeleteProblemDialog
          problem={deletingProblem}
          onConfirm={handleConfirmDelete}
          onCancel={handleCloseDeleteDialog}
          deleting={deleting}
          error={deleteError}
        />
      )}
    </div>
  );
}

export default CodingTracker;
