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
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-white">
            <GitBranch size={30} className="text-cyan-400" />
            GitHub Integration
          </h1>

          <p className="mt-2 text-slate-400">
            Explore your GitHub profile and public repositories.
          </p>
        </div>

        {username && (
          <button
            type="button"
            onClick={refetchGitHubData}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-fuchsia-900/20 transition hover:-translate-y-0.5 hover:from-fuchsia-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        )}
      </div>

      {/* Missing GitHub Username */}
      {!username && (
        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-8 text-center">
          <GitBranch size={36} className="mx-auto mb-4 text-slate-500" />
          <h2 className="text-lg font-semibold text-white">
            GitHub username not configured
          </h2>
          <p className="mt-2 text-slate-400">
            Please configure your GitHub username in Settings first.
          </p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-8 text-center text-slate-400">
          <RefreshCw
            size={24}
            className="mx-auto mb-3 animate-spin text-cyan-400"
          />
          Fetching GitHub profile and repositories...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
          {error}
        </div>
      )}

      {/* GitHub Profile and Repositories */}
      {!loading && profile && (
        <>
          <GitHubProfile profile={profile} />

          <section className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Public Repositories
              </h2>

              <p className="mt-2 text-sm text-slate-400">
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
