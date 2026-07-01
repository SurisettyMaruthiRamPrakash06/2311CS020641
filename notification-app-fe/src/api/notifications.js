import { BASE_URL, TOKEN } from "../config";
import { log } from "../utils/logger";

export async function fetchNotifications() {
  try {
    const response = await fetch(`${BASE_URL}/notifications`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    });

    const data = await response.json();

    await log(
      "frontend",
      "info",
      "api",
      "Notifications fetched successfully"
    );

    return data.notifications;
  } catch (error) {

    await log(
      "frontend",
      "error",
      "api",
      error.message
    );

    return [];
  }
}