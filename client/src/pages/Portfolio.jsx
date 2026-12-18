import useProjects from "../hooks/useProjects";
import { updateProject } from "../services/project.service";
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

  // Projects available for selection
  const availableProjects = projects.filter(
    (project) => !project.showInPortfolio,
  );

  // Projects selected for the portfolio
  const portfolioProjects = projects.filter(
    (project) => project.showInPortfolio,
  );

  // Featured projects
  const featuredProjects = portfolioProjects.filter(
    (project) => project.isFeatured,
  );

  if (loading) {
    return <p className="text-slate-500">Loading portfolio...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Portfolio Management
        </h1>

        <p className="mt-2 text-slate-500">
          Select and showcase your best development projects.
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Available Projects</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800">
            {availableProjects.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Portfolio Projects</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-600">
            {portfolioProjects.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Featured Projects</p>
          <h2 className="mt-2 text-2xl font-bold text-yellow-600">
            {featuredProjects.length}
          </h2>
        </div>
      </div>

      {/* Available Projects Section */}
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          Available Projects
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Select projects that you want to showcase in your portfolio.
        </p>
      </div>

      {/* My Portfolio Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">My Portfolio</h2>

          <p className="mt-1 text-sm text-slate-500">
            Projects selected to showcase your development work.
          </p>
        </div>

        {portfolioProjects.length === 0 ? (
          <p className="text-slate-500">
            No projects added to your portfolio yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {portfolioProjects.map((project) => (
              <div
                key={project._id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold text-slate-800">
                    {project.name}
                  </h3>

                  {project.isFeatured && (
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                      ★ Featured
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm text-slate-600">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology, index) => (
                    <span
                      key={`${technology}-${index}`}
                      className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-green-600 hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleFeatured(project)}
                  className={`mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium text-white ${
                    project.isFeatured
                      ? "bg-yellow-600 hover:bg-yellow-700"
                      : "bg-slate-700 hover:bg-slate-800"
                  }`}
                >
                  {project.isFeatured
                    ? "★ Featured Project"
                    : "☆ Feature Project"}
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveFromPortfolio(project)}
                  className="mt-5 w-full rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Remove from Portfolio
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Portfolio Preview */}
      {portfolioProjects.length > 0 && (
        <PortfolioPreview projects={portfolioProjects} />
      )}

      {/* Portfolio Projects */}
      {availableProjects.length === 0 ? (
        <p className="text-slate-500">
          All projects have been added to your portfolio!
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {availableProjects.map((project) => (
            <div
              key={project._id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold text-slate-800">
                  {project.name}
                </h2>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
                  {project.status}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                {project.description}
              </p>

              <p className="mt-4 text-sm font-medium text-slate-700">
                Category: {project.category}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology, index) => (
                  <span
                    key={`${technology}-${index}`}
                    className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    GitHub
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-green-600 hover:underline"
                  >
                    Live Demo
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleAddToPortfolio(project)}
                disabled={project.showInPortfolio}
                className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-green-600"
              >
                {project.showInPortfolio
                  ? "✓ Added to Portfolio"
                  : "+ Add to Portfolio"}
              </button>
              <button
                type="button"
                onClick={() => handleToggleFeatured(project)}
                disabled={!project.showInPortfolio}
                className={`mt-3 w-full rounded-lg px-4 py-2 text-sm font-medium text-white ${
                  project.isFeatured
                    ? "bg-yellow-600 hover:bg-yellow-700"
                    : "bg-slate-700 hover:bg-slate-800"
                } disabled:cursor-not-allowed disabled:bg-slate-300`}
              >
                {project.isFeatured
                  ? "★ Featured Project"
                  : "☆ Feature Project"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Portfolio;
