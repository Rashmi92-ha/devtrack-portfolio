import { MapPin, Users, BookMarked, ExternalLink } from "lucide-react";

function GitHubProfile({ profile }) {
  if (!profile) return null;

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10 md:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        {/* Profile Avatar */}
        <div className="shrink-0">
          <img
            src={profile.avatar_url}
            alt={`${profile.login}'s avatar`}
            className="h-28 w-28 rounded-full border-4 border-slate-700 object-cover shadow-lg shadow-cyan-950/30"
          />
        </div>

        {/* Profile Details */}
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-bold text-white">
              {profile.name || profile.login}
            </h2>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
            >
              @{profile.login}
              <ExternalLink size={14} />
            </a>
          </div>

          {profile.bio && (
            <p className="mt-3 leading-7 text-slate-300">{profile.bio}</p>
          )}

          {profile.location && (
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-400 sm:justify-start">
              <MapPin size={17} className="text-fuchsia-400" />
              {profile.location}
            </p>
          )}

          {/* GitHub Statistics */}
          <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-4 sm:justify-start">
            <div className="flex items-center gap-2 text-slate-300">
              <BookMarked size={19} className="text-cyan-400" />
              <span>
                <strong className="text-white">{profile.public_repos}</strong>{" "}
                Repositories
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Users size={19} className="text-fuchsia-400" />
              <span>
                <strong className="text-white">{profile.followers}</strong>{" "}
                Followers
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Users size={19} className="text-purple-400" />
              <span>
                <strong className="text-white">{profile.following}</strong>{" "}
                Following
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GitHubProfile;
