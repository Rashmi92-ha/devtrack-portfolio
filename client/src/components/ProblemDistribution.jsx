import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getProblemDistribution } from "../utils/dashboard.utils";

function ProblemDistribution({ problems = [] }) {
  // Calculate the number of problems for each difficulty
  const difficultyData = getProblemDistribution(problems);

  const totalProblems = difficultyData.reduce(
    (total, item) => total + item.value,
    0,
  );

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">
        Problem Distribution
      </h2>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Problems by difficulty level
      </p>

      {totalProblems > 0 ? (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={difficultyData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              innerRadius={55}
              paddingAngle={4}
            >
              {difficultyData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[260px] flex items-center justify-center text-slate-400">
          No problems tracked yet.
        </div>
      )}
    </div>
  );
}

export default ProblemDistribution;
