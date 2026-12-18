import { useState } from "react";
import { RefreshCw, GitBranch } from "lucide-react";

import useGitHub from "../hooks/useGitHub";
import GitHubProfile from "../components/github/GitHubProfile";
import GitHubRepositories from "../components/github/GitHubRepositories";

function GitHub() {
  const [username] = useState(
    () => localStorage.getItem("githubUsername")?.trim() || "",
  );

  const { profile, repositories, loading, error, refetchGitHubData } =
    useGitHub(username);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <GitBranch size={28} />
            GitHub Integration
          </h1>

          <p className="text-slate-500 mt-1">
            Explore your GitHub profile and public repositories.
          </p>
        </div>

        {username && (
          <button
            onClick={refetchGitHubData}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        )}
      </div>

      {!username && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-slate-600">
            Please configure your GitHub username in Settings first.
          </p>
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-xl p-8 text-center text-slate-500">
          Fetching GitHub profile and repositories...
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
          {error}
        </div>
      )}

      {!loading && profile && (
        <>
          <GitHubProfile profile={profile} />

          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Public Repositories
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Showing {repositories.length} repositories
              </p>
            </div>

            <GitHubRepositories repositories={repositories} />
          </section>
        </>
      )}
    </div>
  );
}

export default GitHub;
