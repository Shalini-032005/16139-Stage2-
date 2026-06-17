import { useEffect } from "react";
import {
  Alert,
  Box,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { useNotifications } from "../hooks/useNotifications";
import { log } from "../api/logger";

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function PriorityNotificationsPage() {
  const { notifications, loading, error } =
    useNotifications("All");

  useEffect(() => {
    log(
      "info",
      "Priority notifications page loaded"
    );
  }, []);

  const priorityNotifications = [...notifications]
    .sort((a, b) => {
      const weightDiff =
        weights[b.Type] - weights[a.Type];

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return (
        new Date(b.Timestamp) -
        new Date(a.Timestamp)
      );
    })
    .slice(0, 5);

  return (
    <Box
      sx={{
        maxWidth: 720,
        mx: "auto",
        px: 2,
        py: 4,
      }}
    >
      <Typography
        variant="h5"
        fontWeight={700}
      >
        Priority Notifications
      </Typography>

      <Divider sx={{ my: 3 }} />

      {loading && (
        <Typography>
          Loading...
        </Typography>
      )}

      {!loading && error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {!loading &&
        !error &&
        priorityNotifications.length === 0 && (
          <Alert severity="info">
            No priority notifications found
          </Alert>
        )}

      {!loading &&
        !error &&
        priorityNotifications.length > 0 && (
          <Stack spacing={1.5}>
            {priorityNotifications.map((n) => (
              <Alert
                key={n.ID}
                severity="warning"
              >
                <Typography
                  fontWeight="bold"
                >
                  {n.Type}
                </Typography>

                <Typography>
                  {n.Message}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  {n.Timestamp}
                </Typography>
              </Alert>
            ))}
          </Stack>
        )}
    </Box>
  );
}