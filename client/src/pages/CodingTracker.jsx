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
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Coding Tracker
          </h1>

          <p className="mt-2 text-slate-400">
            Track and manage your coding practice.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddProblem}
          className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/20 transition hover:-translate-y-0.5 hover:from-fuchsia-500 hover:to-purple-500"
        >
          + Add Problem
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0 rounded-2xl border border-slate-700/70 bg-[#111827] p-4 shadow-lg sm:p-6">
          <p className="text-sm text-slate-400">Total Problems</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {problems.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg">
          <p className="text-sm text-slate-400">Solved</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-400">
            {problems.filter((problem) => problem.status === "Solved").length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg">
          <p className="text-sm text-slate-400">In Progress</p>
          <h2 className="mt-2 text-3xl font-bold text-cyan-400">
            {
              problems.filter((problem) => problem.status === "In Progress")
                .length
            }
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg">
          <p className="text-sm text-slate-400">To Do</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-400">
            {problems.filter((problem) => problem.status === "To Do").length}
          </h2>
        </div>
      </div>

      {/* Problems Table */}
      <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">Coding Problems</h2>

          <p className="mt-1 text-sm text-slate-400">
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
              className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20"
            />

            {/* Platform Filter */}
            <select
              value={platformFilter}
              onChange={(event) => setPlatformFilter(event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20"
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
              className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20"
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
              className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20"
            >
              <option value="All">All Statuses</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Solved">Solved</option>
            </select>
          </div>
        </div>

        {filteredProblems.length === 0 ? (
          <p className="text-center py-8 text-slate-400">
            No matching coding problems found.
          </p>
        ) : (
          <div className="w-full overflow-x-auto rounded-xl">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-left text-slate-300">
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
                    className="border-b border-slate-700/60 transition hover:bg-slate-800/60"
                  >
                    <td className="px-4 py-4 font-medium text-white">
                      {problem.problemUrl ? (
                        <a
                          href={problem.problemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 transition hover:text-cyan-300 hover:underline"
                        >
                          {problem.title}
                        </a>
                      ) : (
                        problem.title
                      )}
                    </td>

                    <td className="px-4 py-4 text-slate-200">
                      {problem.platform}
                    </td>

                    <td className="px-4 py-4 text-slate-200">
                      {problem.difficulty}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {problem.topic || "-"}
                    </td>

                    <td className="px-4 py-4 text-slate-200">
                      {problem.status}
                    </td>

                    <td className="px-4 py-4 text-slate-400">
                      {problem.solvedAt
                        ? new Date(problem.solvedAt).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleEditProblem(problem)}
                          className="font-medium text-cyan-400 transition hover:text-cyan-300"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteClick(problem)}
                          className="font-medium text-red-400 transition hover:text-red-300"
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
