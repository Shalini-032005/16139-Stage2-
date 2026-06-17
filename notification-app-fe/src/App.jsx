import { useState } from "react";

import { NotificationsPage } from "./pages/NotificationsPage";
import { PriorityNotificationsPage } from "./pages/PriorityNotificationsPage";

import {
  Button,
  ButtonGroup,
  Box,
} from "@mui/material";

export default function App() {
  const [page, setPage] = useState("notifications");

  return (
    <Box>
      <ButtonGroup sx={{ m: 2 }}>
        <Button
          onClick={() =>
            setPage("notifications")
          }
        >
          Notifications
        </Button>

        <Button
          onClick={() =>
            setPage("priority")
          }
        >
          Priority Notifications
        </Button>
      </ButtonGroup>

      {page === "notifications" ? (
        <NotificationsPage />
      ) : (
        <PriorityNotificationsPage />
      )}
    </Box>
  );
}