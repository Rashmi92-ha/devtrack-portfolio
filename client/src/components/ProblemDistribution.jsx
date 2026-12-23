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
  const difficultyData = getProblemDistribution(problems);

  const totalProblems = difficultyData.reduce(
    (total, item) => total + item.value,
    0,
  );

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10">
      {/* Chart Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">
          Problem Distribution
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Problems by difficulty level
        </p>
      </div>

      {/* Pie Chart */}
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
                <Cell
                  key={entry.name}
                  fill={entry.color}
                  stroke="#111827"
                  strokeWidth={3}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#0B1020",
                border: "1px solid #334155",
                borderRadius: "10px",
                color: "#F8FAFC",
              }}
              itemStyle={{ color: "#F8FAFC" }}
            />

            <Legend
              wrapperStyle={{
                color: "#CBD5E1",
                fontSize: "13px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-[260px] items-center justify-center text-sm text-slate-400">
          No problems tracked yet.
        </div>
      )}
    </div>
  );
}

export default ProblemDistribution;
