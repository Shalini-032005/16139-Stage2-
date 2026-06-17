import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { log } from "../api/logger";

export function useNotifications(filter = "All") {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const data = await fetchNotifications();

        let result = data.notifications || [];

        if (filter !== "All") {
          result = result.filter(
            (n) => n.Type === filter
          );
        }

        setNotifications(result);

        log(
          "info",
          `Loaded ${result.length} notifications`
        );

        setError(null);
      } catch (err) {
        log(
          "error",
          err.message
        );

        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [filter]);

  return {
    notifications,
    totalPages: 1,
    loading,
    error,
  };
}