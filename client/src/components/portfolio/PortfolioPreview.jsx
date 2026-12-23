import { GitBranch, ExternalLink, Star, BriefcaseBusiness } from "lucide-react";

function PortfolioPreview({ projects }) {
  const featuredProjects = projects.filter((project) => project.isFeatured);

  const otherProjects = projects.filter((project) => !project.isFeatured);

  const renderProjectCard = (project, isFeatured = false) => (
    <div
      key={project._id}
      className="flex min-w-0 flex-col rounded-xl border border-slate-700/70 bg-[#0B1020] p-5 transition duration-300 hover:border-fuchsia-500/40"
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <h4 className="min-w-0 break-words text-lg font-semibold text-white">
          {project.name}
        </h4>

        {isFeatured && (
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

      <div className="mt-auto flex flex-wrap gap-5 pt-5">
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
    </div>
  );

  return (
    <section className="min-w-0 space-y-8 rounded-2xl border border-slate-700/70 bg-[#111827] p-4 shadow-lg sm:p-6 md:p-8">
      {/* Developer Introduction */}
      <div className="min-w-0 border-b border-slate-700/70 pb-6">
        <div className="flex items-center gap-2">
          <BriefcaseBusiness size={18} className="text-cyan-400" />
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Developer Portfolio
          </p>
        </div>

        <h2 className="mt-3 break-words text-2xl font-bold text-white sm:text-3xl">
          Rashmi K S
        </h2>

        <h3 className="mt-2 text-base font-medium text-slate-300 sm:text-xl">
          Angular Developer | Full Stack Developer
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Passionate developer focused on building scalable web applications
          using Angular, React, JavaScript, TypeScript, Node.js and modern
          technologies.
        </p>
      </div>

      {/* Featured Projects */}
      <div className="min-w-0 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white">Featured Projects</h3>
          <p className="mt-1 text-sm text-slate-400">
            Highlighted development projects.
          </p>
        </div>

        {featuredProjects.length === 0 ? (
          <p className="rounded-xl border border-slate-700/60 bg-[#0B1020] p-5 text-sm text-slate-400">
            No featured projects selected yet.
          </p>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
            {featuredProjects.map((project) =>
              renderProjectCard(project, true),
            )}
          </div>
        )}
      </div>

      {/* Other Projects */}
      <div className="min-w-0 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white">Other Projects</h3>
          <p className="mt-1 text-sm text-slate-400">
            More projects from your portfolio.
          </p>
        </div>

        {otherProjects.length === 0 ? (
          <p className="rounded-xl border border-slate-700/60 bg-[#0B1020] p-5 text-sm text-slate-400">
            No other projects to display.
          </p>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
            {otherProjects.map((project) => renderProjectCard(project))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PortfolioPreview;
