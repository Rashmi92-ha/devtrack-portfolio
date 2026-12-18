import { useCallback, useEffect, useState } from "react";
import { getAllProjects } from "../services/project.service";

function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllProjects();
      setProjects(response.data);
    } catch (error) {
      setError("Unable to fetch projects.");
      console.error("Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects,
    loading,
    error,
    refetchProjects: fetchProjects,
  };
}

export default useProjects;
