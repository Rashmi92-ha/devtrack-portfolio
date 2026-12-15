import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const difficultyData = [
  { name: "Easy", value: 65, color: "#22c55e" },
  { name: "Medium", value: 35, color: "#f59e0b" },
  { name: "Hard", value: 20, color: "#ef4444" },
];

function ProblemDistribution() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">
        Problem Distribution
      </h2>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Problems by difficulty level
      </p>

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
    </div>
  );
}

export default ProblemDistribution;
