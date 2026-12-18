import { ExternalLink, Star, GitFork, Code2 } from "lucide-react";

function GitHubRepositories({ repositories }) {
  if (!repositories?.length) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <p className="text-slate-500">No public repositories found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {repositories.map((repo) => (
        <div
          key={repo.id}
          className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-blue-600 break-words">
              {repo.name}
            </h3>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${repo.name} on GitHub`}
              className="text-slate-400 hover:text-blue-600"
            >
              <ExternalLink size={18} />
            </a>
          </div>

          <p className="text-sm text-slate-500 mt-2 min-h-10">
            {repo.description || "No description available."}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-5 text-sm text-slate-600">
            {repo.language && (
              <span className="flex items-center gap-1">
                <Code2 size={16} />
                {repo.language}
              </span>
            )}

            <span className="flex items-center gap-1">
              <Star size={16} />
              {repo.stargazers_count}
            </span>

            <span className="flex items-center gap-1">
              <GitFork size={16} />
              {repo.forks_count}
            </span>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            Updated {new Date(repo.updated_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default GitHubRepositories;
