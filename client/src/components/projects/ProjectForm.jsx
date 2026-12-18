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
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Project Name */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Project Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="Enter project name"
        />
      </div>

      {/* Description */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="3"
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="Describe your project"
        />
      </div>

      {/* Technologies */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Technologies
        </label>

        <input
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="React, Node.js, MongoDB"
        />

        <p className="mt-1 text-xs text-slate-500">
          Separate technologies using commas.
        </p>
      </div>

      {/* Category */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Category
        </label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Full Stack">Full Stack</option>
          <option value="AI/ML">AI/ML</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Status */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Status
        </label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="Planning">Planning</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* GitHub Repository */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Select GitHub Repository
        </label>

        <select
          value={formData.githubUrl}
          onChange={(event) =>
            setFormData((previousData) => ({
              ...previousData,
              githubUrl: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="">Select a repository</option>

          {repositories.map((repo) => (
            <option key={repo.id} value={repo.html_url}>
              {repo.name}
            </option>
          ))}
        </select>

        {githubLoading && (
          <p className="mt-1 text-xs text-slate-500">Loading repositories...</p>
        )}

        {githubError && (
          <p className="mt-1 text-xs text-red-600">{githubError}</p>
        )}

        <p className="mt-2 text-xs text-slate-500">
          Or enter a GitHub URL manually:
        </p>

        <input
          type="url"
          name="githubUrl"
          value={formData.githubUrl}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-slate-300 p-3"
          placeholder="https://github.com/username/project"
        />
      </div>

      {/* Live URL */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Live Demo URL
        </label>

        <input
          type="url"
          name="liveUrl"
          value={formData.liveUrl}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 p-3"
          placeholder="https://your-project.com"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-5 py-2 text-slate-700"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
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
