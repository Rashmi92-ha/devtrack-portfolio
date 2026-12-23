import { ExternalLink, Star, GitFork, Code2 } from "lucide-react";

function GitHubRepositories({ repositories }) {
  if (!repositories?.length) {
    return (
      <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-10 text-center">
        <Code2 size={36} className="mx-auto mb-3 text-slate-500" />
        <h3 className="font-semibold text-white">
          No public repositories found
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Your public GitHub repositories will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-2">
      {repositories.map((repo) => (
        <div
          key={repo.id}
          className="group flex min-w-0 flex-col rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/40 hover:shadow-fuchsia-950/20"
        >
          {/* Repository Name */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="break-words text-lg font-semibold text-cyan-400 transition group-hover:text-cyan-300">
              {repo.name}
            </h3>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${repo.name} on GitHub`}
              className="shrink-0 text-slate-500 transition hover:text-fuchsia-400"
            >
              <ExternalLink size={19} />
            </a>
          </div>

          {/* Description */}
          <p className="mt-3 min-h-10 text-sm leading-6 text-slate-400">
            {repo.description || "No description available."}
          </p>

          {/* Repository Statistics */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">
            {repo.language && (
              <span className="flex items-center gap-2">
                <Code2 size={17} className="text-cyan-400" />
                {repo.language}
              </span>
            )}

            <span className="flex items-center gap-2">
              <Star size={17} className="text-amber-400" />
              {repo.stargazers_count}
            </span>

            <span className="flex items-center gap-2">
              <GitFork size={17} className="text-fuchsia-400" />
              {repo.forks_count}
            </span>
          </div>

          {/* Last Updated */}
          <div className="mt-auto border-t border-slate-700/60 pt-4 mt-5">
            <p className="text-xs text-slate-500">
              Updated {new Date(repo.updated_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GitHubRepositories;
