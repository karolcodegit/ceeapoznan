import axios from "axios"
import { formsApiUrl } from "./formsApi"

/**
 * Client-side registration write — secrets live in Netlify `submit-register`.
 * Prefer submitting via Form apiEndpoint (same function); this helper remains
 * for call sites that still invoke saveToAirtable directly.
 */
export function saveToAirtable(enrichedForm) {
  return axios
    .post(formsApiUrl("submit-register"), enrichedForm, {
      headers: { "Content-Type": "application/json" },
    })
    .then(response => response.data)
}
