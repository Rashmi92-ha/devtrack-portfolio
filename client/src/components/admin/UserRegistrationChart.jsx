import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const getMonthName = (month) =>
  new Date(2000, month - 1).toLocaleString("en-US", {
    month: "short",
  });

function UserRegistrationChart({ data = [] }) {
  const chartData = data.map((item) => ({
    month: `${getMonthName(item.month)} ${item.year}`,
    users: item.count,
    sortKey: item.year * 12 + item.month,
  }));

  chartData.sort((a, b) => a.sortKey - b.sortKey);

  const totalRegistrations = chartData.reduce(
    (sum, item) => sum + item.users,
    0,
  );

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">
          User Registration Trends
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Monthly user registrations over the last six months
        </p>
      </div>

      {totalRegistrations > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

            <XAxis
              dataKey="month"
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

            <Line
              type="monotone"
              dataKey="users"
              name="Registered Users"
              stroke="#22D3EE"
              strokeWidth={3}
              dot={{ r: 5, fill: "#22D3EE" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-[300px] items-center justify-center text-sm text-slate-400">
          No registration data available.
        </div>
      )}
    </div>
  );
}

export default UserRegistrationChart;
