import { DASHBOARD_STATS } from "../constants/dashboard.constants";
import CodingActivity from "../components/CodingActivity";
import ProblemDistribution from "../components/ProblemDistribution";
import RecentActivity from "../components/RecentActivity";
import useProblems from "../hooks/useProblems";
import { getDashboardStats } from "../utils/dashboard.utils";
import useProjects from "../hooks/useProjects";

function Dashboard() {
  const { problems, loading, error } = useProblems();
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
  } = useProjects();

  const statsValues = getDashboardStats(problems, projects);

  const stats = DASHBOARD_STATS.map((stat) => ({
    ...stat,
    value: statsValues[stat.key],
  }));

  if (loading || projectsLoading) {
    return <p className="text-slate-400">Loading dashboard...</p>;
  }

  if (error || projectsError) {
    return <p className="text-red-400">{error || projectsError}</p>;
  }

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-400">
          Welcome back! Here's your coding progress.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/40 hover:shadow-fuchsia-950/20"
            >
              <div className={`shrink-0 rounded-xl p-3 ${stat.bg}`}>
                <Icon size={26} className={stat.color} />
              </div>

              <div className="min-w-0">
                <p className="whitespace-nowrap text-sm text-slate-400">
                  {stat.title}
                </p>

                <h2 className="mt-1 text-2xl font-bold text-white">
                  {stat.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CodingActivity problems={problems} />
        <ProblemDistribution problems={problems} />
      </div>

      {/* Recent Activity */}
      <div>
        <RecentActivity problems={problems} />
      </div>
    </div>
  );
}

export default Dashboard;
