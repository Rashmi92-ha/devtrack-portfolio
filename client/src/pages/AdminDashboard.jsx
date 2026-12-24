import { Users, Code, FolderKanban } from "lucide-react";
import useAdminStats from "../hooks/useAdminStats";
import ProblemDifficultyChart from "../components/admin/ProblemDifficultyChart";
import ProblemStatusChart from "../components/admin/ProblemStatusChart";
import ProjectsByStatusChart from "../components/admin/ProjectsByStatusChart";
import ProjectsByCategoryChart from "../components/admin/ProjectsByCategoryChart";
import UserRegistrationChart from "../components/admin/UserRegistrationChart";

function AdminDashboard() {
  const { stats, loading, error } = useAdminStats();

  if (loading) {
    return <p className="text-slate-400">Loading admin dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-400">{error}</p>;
  }

  const summaryCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      title: "Total Problems",
      value: stats.totalProblems,
      icon: Code,
      color: "text-fuchsia-400",
      bg: "bg-fuchsia-500/10",
    },
    {
      title: "Total Projects",
      value: stats.totalProjects,
      icon: FolderKanban,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-slate-400">
          Overview of DevTrack platform analytics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/40"
            >
              <div className={`shrink-0 rounded-xl p-3 ${card.bg}`}>
                <Icon size={26} className={card.color} />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-400">{card.title}</p>

                <h2 className="mt-1 text-2xl font-bold text-white">
                  {card.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Problem Analytics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ProblemDifficultyChart data={stats.problemsByDifficulty} />

        <ProblemStatusChart data={stats.problemsByStatus} />
      </div>

      {/* Project Analytics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ProjectsByStatusChart data={stats.projectsByStatus} />

        <ProjectsByCategoryChart data={stats.projectsByCategory} />
      </div>

      {/* User Registration Analytics */}
      <div className="grid grid-cols-1 gap-6">
        <UserRegistrationChart data={stats.userRegistrationTrends} />
      </div>
    </div>
  );
}

export default AdminDashboard;
