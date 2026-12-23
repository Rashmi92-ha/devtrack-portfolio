import { CheckCircle, Clock } from "lucide-react";
import { DIFFICULTY_STYLES } from "../constants/problem.constants";
import { getRecentActivity } from "../utils/dashboard.utils";

function RecentActivity({ problems = [] }) {
  const recentProblems = getRecentActivity(problems);

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10">
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">
          Recent Coding Activity
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Your recently solved problems
        </p>
      </div>

      {/* Recent Problems */}
      {recentProblems.length > 0 ? (
        <div className="space-y-4">
          {recentProblems.map((problem) => (
            <div
              key={problem._id}
              className="flex items-center justify-between gap-4 border-b border-slate-700/60 pb-4 transition last:border-0 last:pb-0 hover:border-slate-600"
            >
              <div className="flex min-w-0 items-start gap-3">
                <CheckCircle
                  size={20}
                  className="mt-1 shrink-0 text-emerald-400"
                />

                <div className="min-w-0">
                  <h3 className="font-medium text-slate-100">
                    {problem.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {problem.topic || "General"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    DIFFICULTY_STYLES[problem.difficulty]
                  }`}
                >
                  {problem.difficulty}
                </span>

                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock size={12} />

                  {new Date(problem.solvedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-10 text-center text-slate-400">
          No solved problems yet. Keep coding!
        </div>
      )}
    </div>
  );
}

export default RecentActivity;
