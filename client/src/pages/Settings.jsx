import { useState } from "react";
import { Check, GitBranch, Settings as SettingsIcon } from "lucide-react";
import Dialog from "../components/common/Dialog";

function Settings() {
  const [githubUsername, setGithubUsername] = useState(
    localStorage.getItem("githubUsername") || "",
  );

  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem("githubUsername", githubUsername.trim());

    setShowSuccessDialog(true);
  };

  return (
    <>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-white">
            <SettingsIcon size={29} className="text-cyan-400" />
            Settings
          </h1>

          <p className="mt-2 text-slate-400">
            Manage your developer workspace preferences.
          </p>
        </div>

        {/* GitHub Configuration */}
        <div className="max-w-2xl rounded-2xl border border-slate-700/70 bg-[#111827] p-6 shadow-lg shadow-black/10 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-fuchsia-500/10 p-3">
              <GitBranch size={24} className="text-fuchsia-400" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                GitHub Configuration
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Connect your public GitHub profile to DevTrack.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label
                htmlFor="githubUsername"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                GitHub Username
              </label>

              <input
                id="githubUsername"
                type="text"
                value={githubUsername}
                onChange={(event) => setGithubUsername(event.target.value)}
                placeholder="Enter your GitHub username"
                className="w-full rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />

              <p className="mt-2 text-xs text-slate-500">
                Enter your GitHub username, not your profile URL.
              </p>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg shadow-fuchsia-900/20 transition hover:-translate-y-0.5 hover:from-fuchsia-500 hover:to-purple-500"
            >
              <Check size={18} />
              Save Settings
            </button>
          </form>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog
        isOpen={showSuccessDialog}
        title="Success!"
        message="GitHub username saved successfully!"
        onClose={() => setShowSuccessDialog(false)}
      />
    </>
  );
}

export default Settings;
