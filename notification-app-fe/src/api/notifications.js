import { getAccessToken } from "./auth";

const NOTIFICATIONS_URL =
  "http://4.224.186.213/evaluation-service/notifications";

export async function fetchNotifications(
  page = 1,
  limit = 10,
  notificationType = "All"
) {
  const token = await getAccessToken();

  const params = new URLSearchParams({
    page,
    limit,
  });

  if (notificationType !== "All") {
    params.append(
      "notification_type",
      notificationType
    );
  }

  const response = await fetch(
    `${NOTIFICATIONS_URL}?${params}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch notifications (${response.status})`
    );
  }

  return await response.json();
}