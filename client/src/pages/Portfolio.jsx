import useProjects from "../hooks/useProjects";
import { updateProject } from "../services/project.service";
import {
  Star,
  GitBranch,
  ExternalLink,
  FolderKanban,
  BriefcaseBusiness,
} from "lucide-react";
import PortfolioPreview from "../components/portfolio/PortfolioPreview";

function Portfolio() {
  const { projects, loading, error, refetchProjects } = useProjects();

  const handleAddToPortfolio = async (project) => {
    try {
      await updateProject(project._id, {
        showInPortfolio: true,
      });

      await refetchProjects();
    } catch (error) {
      console.error("Error adding project to portfolio:", error);
    }
  };

  const handleToggleFeatured = async (project) => {
    try {
      await updateProject(project._id, {
        isFeatured: !project.isFeatured,
      });

      await refetchProjects();
    } catch (error) {
      console.error("Error updating featured project:", error);
    }
  };

  const handleRemoveFromPortfolio = async (project) => {
    try {
      await updateProject(project._id, {
        showInPortfolio: false,
        isFeatured: false,
      });

      await refetchProjects();
    } catch (error) {
      console.error("Error removing project from portfolio:", error);
    }
  };

  const availableProjects = projects.filter(
    (project) => !project.showInPortfolio,
  );

  const portfolioProjects = projects.filter(
    (project) => project.showInPortfolio,
  );

  const featuredProjects = portfolioProjects.filter(
    (project) => project.isFeatured,
  );

  if (loading) {
    return <p className="text-slate-400">Loading portfolio...</p>;
  }

  if (error) {
    return <p className="text-red-400">{error}</p>;
  }

  return (
    <div className="w-full min-w-0 max-w-full space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="break-words text-3xl font-bold tracking-tight text-white">
          Portfolio Management
        </h1>

        <p className="mt-2 text-slate-400">
          Select and showcase your best development projects.
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-5 shadow-lg">
          <div className="flex items-center gap-3">
            <FolderKanban className="text-cyan-400" size={22} />
            <p className="text-sm text-slate-400">Available Projects</p>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-white">
            {availableProjects.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-5 shadow-lg">
          <div className="flex items-center gap-3">
            <BriefcaseBusiness className="text-purple-400" size={22} />
            <p className="text-sm text-slate-400">Portfolio Projects</p>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-purple-400">
            {portfolioProjects.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-5 shadow-lg">
          <div className="flex items-center gap-3">
            <Star className="text-amber-400" size={22} />
            <p className="text-sm text-slate-400">Featured Projects</p>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-amber-400">
            {featuredProjects.length}
          </h2>
        </div>
      </div>

      {/* My Portfolio */}
      <section className="min-w-0 space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-white">My Portfolio</h2>
          <p className="mt-2 text-sm text-slate-400">
            Projects selected to showcase your development work.
          </p>
        </div>

        {portfolioProjects.length === 0 ? (
          <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-8 text-center">
            <FolderKanban size={36} className="mx-auto mb-3 text-slate-500" />
            <p className="text-slate-400">
              No projects added to your portfolio yet.
            </p>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {portfolioProjects.map((project) => (
              <div
                key={project._id}
                className="flex min-w-0 flex-col rounded-2xl border border-slate-700/70 bg-[#111827] p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/40"
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-lg font-semibold text-white">
                    {project.name}
                  </h3>

                  {project.isFeatured && (
                    <span className="flex shrink-0 items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                      <Star size={12} />
                      Featured
                    </span>
                  )}
                </div>

                <p className="mt-3 break-words text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology, index) => (
                    <span
                      key={`${technology}-${index}`}
                      className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
                    >
                      <GitBranch size={16} />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-fuchsia-400 transition hover:text-fuchsia-300"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>

                <div className="mt-auto space-y-3 pt-6">
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(project)}
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      project.isFeatured
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                        : "border-slate-600 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {project.isFeatured
                      ? "★ Featured Project"
                      : "☆ Feature Project"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemoveFromPortfolio(project)}
                    className="w-full rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    Remove from Portfolio
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Portfolio Preview */}
      {portfolioProjects.length > 0 && (
        <PortfolioPreview projects={portfolioProjects} />
      )}

      {/* Available Projects */}
      <section className="min-w-0 space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-white">Available Projects</h2>

          <p className="mt-2 text-sm text-slate-400">
            Select projects that you want to showcase in your portfolio.
          </p>
        </div>

        {availableProjects.length === 0 ? (
          <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-8 text-center">
            <p className="text-slate-400">
              All projects have been added to your portfolio!
            </p>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {availableProjects.map((project) => (
              <div
                key={project._id}
                className="flex min-w-0 flex-col rounded-2xl border border-slate-700/70 bg-[#111827] p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/40"
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-lg font-semibold text-white">
                    {project.name}
                  </h3>

                  <span className="shrink-0 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 break-words text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <p className="mt-4 text-sm text-slate-300">
                  <span className="font-medium text-slate-400">Category:</span>{" "}
                  {project.category}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology, index) => (
                    <span
                      key={`${technology}-${index}`}
                      className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
                    >
                      <GitBranch size={16} />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>

                <div className="mt-auto space-y-3 pt-6">
                  <button
                    type="button"
                    onClick={() => handleAddToPortfolio(project)}
                    className="w-full rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:from-fuchsia-500 hover:to-purple-500"
                  >
                    + Add to Portfolio
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(project)}
                    disabled={!project.showInPortfolio}
                    className="w-full rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {project.isFeatured
                      ? "★ Featured Project"
                      : "☆ Feature Project"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Portfolio;
