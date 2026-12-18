import axios from "axios";

const githubApi = axios.create({
  baseURL: import.meta.env.VITE_GITHUB_API_URL,
});

export const getGitHubProfile = async (username) => {
  const response = await githubApi.get(`/users/${username}`);
  return response.data;
};

export const getGitHubRepositories = async (username) => {
  const response = await githubApi.get(`/users/${username}/repos`, {
    params: {
      sort: "updated",
      per_page: 100,
    },
  });

  return response.data;
};