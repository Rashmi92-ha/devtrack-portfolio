import { Code, CheckCircle, FolderKanban, Flame } from "lucide-react";
import CodingActivity from "../components/CodingActivity";
import ProblemDistribution from "../components/ProblemDistribution";
import RecentActivity from "../components/RecentActivity";

const stats = [
  {
    title: "Problems Solved",
    value: "120",
    icon: Code,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Easy Problems",
    value: "65",
    icon: CheckCircle,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    title: "Projects",
    value: "8",
    icon: FolderKanban,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    title: "Current Streak",
    value: "7 Days",
    icon: Flame,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];

function Dashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-2">
          Welcome back! Here's your coding progress.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4 min-w-0"
            >
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <Icon size={26} className={stat.color} />
              </div>

              <div>
                <p className="text-sm text-slate-500 whitespace-nowrap">
                  {stat.title}
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mt-1">
                  {stat.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodingActivity />
        <ProblemDistribution />
      </div>

      {/* Recent Activity Section */}
      <div className="mt-8">
        <RecentActivity />
      </div>
    </div>
  );
}

export default Dashboard;
