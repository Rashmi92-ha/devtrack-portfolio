import { MapPin, Users, BookMarked, ExternalLink } from "lucide-react";

function GitHubProfile({ profile }) {
  if (!profile) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <img
          src={profile.avatar_url}
          alt={`${profile.login}'s avatar`}
          className="w-28 h-28 rounded-full border-4 border-slate-100"
        />

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-xl font-bold text-slate-800">
              {profile.name || profile.login}
            </h2>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 text-sm text-blue-600 hover:underline"
            >
              @{profile.login}
              <ExternalLink size={14} />
            </a>
          </div>

          {profile.bio && <p className="text-slate-600 mt-2">{profile.bio}</p>}

          {profile.location && (
            <p className="flex items-center justify-center sm:justify-start gap-2 text-sm text-slate-500 mt-3">
              <MapPin size={16} />
              {profile.location}
            </p>
          )}

          <div className="flex flex-wrap justify-center sm:justify-start gap-6 mt-5">
            <div className="flex items-center gap-2 text-slate-600">
              <BookMarked size={18} />
              <span>
                <strong>{profile.public_repos}</strong> Repositories
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <Users size={18} />
              <span>
                <strong>{profile.followers}</strong> Followers
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <Users size={18} />
              <span>
                <strong>{profile.following}</strong> Following
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GitHubProfile;
