import { useState, useEffect } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { log } from "../api/logger";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [viewed, setViewed] = useState([]);

  const {
    notifications,
    totalPages,
    loading,
    error,
  } = useNotifications(filter);

  useEffect(() => {
    const stored =
      JSON.parse(
        localStorage.getItem("viewedNotifications")
      ) || [];

    setViewed(stored);
  }, []);

  const unreadCount = notifications.filter(
    (n) => !viewed.includes(n.ID)
  ).length;

  const handleFilterChange = (newFilter) => {
    log(
      "info",
      `Filter changed to ${newFilter}`
    );

    setFilter(newFilter);
  };

  const markAsViewed = (id) => {
    if (viewed.includes(id)) return;

    const updated = [...viewed, id];

    setViewed(updated);

    localStorage.setItem(
      "viewedNotifications",
      JSON.stringify(updated)
    );

    log(
      "info",
      `Viewed notification ${id}`
    );
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.5}
        mb={3}
      >
        <Badge
          badgeContent={unreadCount}
          color="primary"
          max={99}
        >
          <NotificationsIcon
            sx={{ fontSize: 28 }}
          />
        </Badge>

        <Typography
          variant="h5"
          fontWeight={700}
        >
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ mb: 3 }}>
        <NotificationFilter
          value={filter}
          onChange={handleFilterChange}
        />
      </Box>

      {loading && (
        <Box
          display="flex"
          justifyContent="center"
          py={6}
        >
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">
          Failed to load notifications: {error}
        </Alert>
      )}

      {!loading &&
        !error &&
        notifications.length === 0 && (
          <Alert severity="info">
            No notifications found
          </Alert>
        )}

      {!loading &&
        !error &&
        notifications.length > 0 && (
          <Stack spacing={1.5}>
            {notifications.map((n) => (
              <Alert
                key={n.ID}
                severity={
                  viewed.includes(n.ID)
                    ? "info"
                    : "success"
                }
                onClick={() =>
                  markAsViewed(n.ID)
                }
                sx={{
                  cursor: "pointer",
                }}
              >
                <strong>{n.Type}</strong>
                {" - "}
                {n.Message}

                {!viewed.includes(n.ID) && (
                  <strong> (NEW)</strong>
                )}
              </Alert>
            ))}
          </Stack>
        )}

      {!loading && totalPages > 1 && (
        <Box
          display="flex"
          justifyContent="center"
          mt={4}
        >
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}