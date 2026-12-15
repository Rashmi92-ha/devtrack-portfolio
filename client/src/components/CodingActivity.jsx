import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const activityData = [
  { day: "Mon", problems: 3 },
  { day: "Tue", problems: 5 },
  { day: "Wed", problems: 2 },
  { day: "Thu", problems: 7 },
  { day: "Fri", problems: 4 },
  { day: "Sat", problems: 8 },
  { day: "Sun", problems: 6 },
];

function CodingActivity() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Coding Activity
        </h2>
        <p className="text-sm text-slate-500 mt-1">Problems solved this week</p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={activityData}>
          <defs>
            <linearGradient id="activityColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="day" />
          <YAxis allowDecimals={false} />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="problems"
            stroke="#2563eb"
            strokeWidth={3}
            fill="url(#activityColor)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CodingActivity;
