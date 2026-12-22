import { useState } from "react";
import { Check } from "lucide-react";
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
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
          <p className="text-slate-500 mt-1">
            Manage your developer workspace preferences.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-xl">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            GitHub Configuration
          </h2>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label
                htmlFor="githubUsername"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                GitHub Username
              </label>

              <input
                id="githubUsername"
                type="text"
                value={githubUsername}
                onChange={(event) => setGithubUsername(event.target.value)}
                placeholder="Enter your GitHub username"
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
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
