import axios from "axios"
import { formsApiUrl } from "./formsApi"

/**
 * Client-side order write — secrets live in Netlify `submit-order`.
 * Prefer submitting via Form apiEndpoint (same function) to avoid double writes.
 */
export function saveAirableOrderBook(enrichedForm) {
  if (!enrichedForm) {
    return Promise.reject(new Error("Brak danych do zapisania!"))
  }

  return axios
    .post(formsApiUrl("submit-order"), enrichedForm, {
      headers: { "Content-Type": "application/json" },
    })
    .then(response => response.data)
}
