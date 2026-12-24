import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ProblemStatusChart({ data = [] }) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">Problems by Status</h2>

        <p className="mt-1 text-sm text-slate-400">
          Overview of problem completion status
        </p>
      </div>

      {total > 0 ? (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              vertical={false}
            />

            <XAxis
              dataKey="status"
              stroke="#94A3B8"
              tick={{ fill: "#CBD5E1", fontSize: 12 }}
            />

            <YAxis
              allowDecimals={false}
              stroke="#94A3B8"
              tick={{ fill: "#CBD5E1", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0B1020",
                border: "1px solid #334155",
                borderRadius: "10px",
                color: "#F8FAFC",
              }}
            />

            <Bar
              dataKey="count"
              name="Problems"
              fill="#A855F7"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-[280px] items-center justify-center text-sm text-slate-400">
          No problems available.
        </div>
      )}
    </div>
  );
}

export default ProblemStatusChart;
