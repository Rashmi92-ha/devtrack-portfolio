import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#22D3EE", "#A855F7", "#F472B6", "#34D399", "#FBBF24"];

function ProjectsByCategoryChart({ data = [] }) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  const chartData = data.map((item) => ({
    name: item.category,
    value: item.count,
  }));

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">
          Projects by Category
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Distribution across project categories
        </p>
      </div>

      {total > 0 ? (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={4}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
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
        <div className="flex h-[280px] items-center justify-center text-sm text-slate-400">
          No projects available.
        </div>
      )}
    </div>
  );
}

export default ProjectsByCategoryChart;
