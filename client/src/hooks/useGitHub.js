import { useCallback, useEffect, useState } from "react";
import {
  getGitHubProfile,
  getGitHubRepositories,
} from "../services/github.service";

function useGitHub(username) {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchGitHubData = useCallback(async () => {
    if (!username?.trim()) {
      setProfile(null);
      setRepositories([]);
      setError("");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const [profileData, repositoryData] = await Promise.all([
        getGitHubProfile(username.trim()),
        getGitHubRepositories(username.trim()),
      ]);

      setProfile(profileData);
      setRepositories(repositoryData);
    } catch (error) {
      setProfile(null);
      setRepositories([]);

      if (error.response?.status === 404) {
        setError("GitHub user not found. Please check the username.");
      } else if (error.response?.status === 403) {
        setError("GitHub API rate limit exceeded. Please try again later.");
      } else {
        setError("Unable to fetch GitHub data. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  return {
    profile,
    repositories,
    loading,
    error,
    refetchGitHubData: fetchGitHubData,
  };
}

export default useGitHub;
