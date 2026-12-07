import axios from "axios"
import { formsApiUrl } from "./formsApi"

/**
 * Client-side notification signup — secrets live in Netlify `submit-notification-book`.
 * Prefer submitting via Form apiEndpoint (same function) to avoid double writes.
 */
export function saveAirableNotificationBook(enrichedForm) {
  if (!enrichedForm) {
    return Promise.reject(new Error("Brak danych do zapisania!"))
  }

  return axios
    .post(formsApiUrl("submit-notification-book"), enrichedForm, {
      headers: { "Content-Type": "application/json" },
    })
    .then(response => response.data)
}
