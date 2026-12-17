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
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  if (error || projectsError) {
    return <p className="text-red-500">{error || projectsError}</p>;
  }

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
        <CodingActivity problems={problems} />
        <ProblemDistribution problems={problems} />
      </div>

      {/* Recent Activity Section */}
      <div className="mt-8">
        <RecentActivity problems={problems} />
      </div>
    </div>
  );
}

export default Dashboard;
