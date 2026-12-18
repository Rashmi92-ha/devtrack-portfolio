import { useCallback, useEffect, useState } from "react";
import { getAllProblems } from "../services/problem.service";

function useProblems() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProblems = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllProblems();
      setProblems(response.data);
    } catch (error) {
      setError("Unable to fetch coding problems.");
      console.error("Error fetching problems:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  return {
    problems,
    loading,
    error,
    refetchProblems: fetchProblems,
  };
}

export default useProblems;
