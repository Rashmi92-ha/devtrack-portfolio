import { useEffect, useState } from "react";
import { getGitHubRepositories } from "../../services/github.service";

const initialFormData = {
  name: "",
  description: "",
  technologies: "",
  category: "Frontend",
  status: "Planning",
  githubUrl: "",
  liveUrl: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20";

const labelClass = "mb-2 block text-sm font-medium text-slate-300";

function ProjectForm({
  onSubmit,
  onCancel,
  submitting,
  initialData = null,
  isEditing = false,
}) {
  const [formData, setFormData] = useState(initialFormData);
  const [repositories, setRepositories] = useState([]);
  const [githubLoading, setGithubLoading] = useState(false);
  const [githubError, setGithubError] = useState("");

  useEffect(() => {
    const username = localStorage.getItem("githubUsername")?.trim();

    if (!username) return;

    const fetchRepositories = async () => {
      setGithubLoading(true);
      setGithubError("");

      try {
        const data = await getGitHubRepositories(username);
        setRepositories(data);
      } catch (error) {
        setGithubError("Unable to load GitHub repositories.");
      } finally {
        setGithubLoading(false);
      }
    };

    fetchRepositories();
  }, []);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        technologies: initialData.technologies?.join(", ") || "",
        category: initialData.category || "Frontend",
        status: initialData.status || "Planning",
        githubUrl: initialData.githubUrl || "",
        liveUrl: initialData.liveUrl || "",
      });
    } else {
      setFormData(initialFormData);
    }
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const projectData = {
      ...formData,
      technologies: formData.technologies
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean),
    };

    onSubmit(projectData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Project Name */}
      <div>
        <label className={labelClass}>Project Name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="Enter project name"
        />
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="3"
          className={inputClass}
          placeholder="Describe your project"
        />
      </div>

      {/* Technologies */}
      <div>
        <label className={labelClass}>Technologies</label>

        <input
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="React, Node.js, MongoDB"
        />

        <p className="mt-2 text-xs text-slate-500">
          Separate technologies using commas.
        </p>
      </div>

      {/* Category and Status */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Category</label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Full Stack">Full Stack</option>
            <option value="AI/ML">AI/ML</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* GitHub Repository */}
      <div>
        <label className={labelClass}>Select GitHub Repository</label>

        <select
          value={formData.githubUrl}
          onChange={(event) =>
            setFormData((previousData) => ({
              ...previousData,
              githubUrl: event.target.value,
            }))
          }
          className={inputClass}
        >
          <option value="">Select a repository</option>

          {repositories.map((repo) => (
            <option key={repo.id} value={repo.html_url}>
              {repo.name}
            </option>
          ))}
        </select>

        {githubLoading && (
          <p className="mt-2 text-xs text-slate-400">Loading repositories...</p>
        )}

        {githubError && (
          <p className="mt-2 text-xs text-red-400">{githubError}</p>
        )}

        <p className="mt-3 text-xs text-slate-400">
          Or enter a GitHub URL manually:
        </p>

        <input
          type="url"
          name="githubUrl"
          value={formData.githubUrl}
          onChange={handleChange}
          className={`${inputClass} mt-2`}
          placeholder="https://github.com/username/project"
        />
      </div>

      {/* Live URL */}
      <div>
        <label className={labelClass}>Live Demo URL</label>

        <input
          type="url"
          name="liveUrl"
          value={formData.liveUrl}
          onChange={handleChange}
          className={inputClass}
          placeholder="https://your-project.com"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-slate-700 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-xl border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-fuchsia-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting
            ? "Saving..."
            : isEditing
              ? "Update Project"
              : "Save Project"}
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;
