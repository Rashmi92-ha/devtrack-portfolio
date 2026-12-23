import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { getCodingActivityData } from "../utils/dashboard.utils";

function CodingActivity({ problems = [] }) {
  const activityData = getCodingActivityData(problems);

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10">
      {/* Chart Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">Coding Activity</h2>

        <p className="mt-1 text-sm text-slate-400">Problems solved this week</p>
      </div>

      {/* Area Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart
          data={activityData}
          margin={{ top: 5, right: 10, left: -15, bottom: 5 }}
        >
          <defs>
            <linearGradient id="activityColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />

              <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#334155"
          />

          <XAxis
            dataKey="day"
            tick={{ fill: "#94A3B8", fontSize: 12 }}
            axisLine={{ stroke: "#475569" }}
            tickLine={false}
          />

          <YAxis
            allowDecimals={false}
            tick={{ fill: "#94A3B8", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#0B1020",
              border: "1px solid #334155",
              borderRadius: "10px",
              color: "#F8FAFC",
            }}
            labelStyle={{ color: "#22D3EE" }}
            itemStyle={{ color: "#F8FAFC" }}
          />

          <Area
            type="monotone"
            dataKey="problems"
            stroke="#22D3EE"
            strokeWidth={3}
            fill="url(#activityColor)"
            activeDot={{
              r: 6,
              fill: "#22D3EE",
              stroke: "#0B1020",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CodingActivity;
