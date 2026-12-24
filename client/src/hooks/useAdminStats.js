import { useEffect, useState } from "react";
import { getAdminStats } from "../services/admin.service";

const useAdminStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getAdminStats();

        setStats(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to fetch admin analytics.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  return { stats, loading, error };
};

export default useAdminStats;
