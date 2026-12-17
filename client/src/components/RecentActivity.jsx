import { CheckCircle, Clock } from "lucide-react";
import { DIFFICULTY_STYLES } from "../constants/problem.constants";
import { getRecentActivity } from "../utils/dashboard.utils";

function RecentActivity({ problems = [] }) {
  const recentProblems = getRecentActivity(problems);

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Coding Activity
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Your recently solved problems
        </p>
      </div>

      {recentProblems.length > 0 ? (
        <div className="space-y-4">
          {recentProblems.map((problem) => (
            <div
              key={problem._id}
              className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
            >
              <div className="flex items-start gap-3 min-w-0">
                <CheckCircle
                  size={20}
                  className="text-green-500 mt-1 shrink-0"
                />

                <div className="min-w-0">
                  <h3 className="font-medium text-slate-800">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{problem.topic}</p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 shrink-0">
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium ${
                    DIFFICULTY_STYLES[problem.difficulty]
                  }`}
                >
                  {problem.difficulty}
                </span>

                <span className="text-xs text-slate-400 flex items-center gap-1">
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
