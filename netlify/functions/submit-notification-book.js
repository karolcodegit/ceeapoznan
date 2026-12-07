const {
  jsonResponse,
  parseJsonBody,
  createAirtableRecord,
  forwardToCloudFunction,
} = require("./_shared")

const CF_URL =
  process.env.CF_NOTIFICATION_BOOK_URL ||
  "https://us-central1-ceea-poznan-426120.cloudfunctions.net/sengrid-notificationBook"

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" })
  }

  try {
    const payload = parseJsonBody(event)

    const fields = {
      Title: payload.title,
      Mail: payload.email,
      Status: "Oczekujący",
      Available: "Niedostępny",
    }

    await createAirtableRecord("AIRTABLE_TABLE_NAME_NOTIFICATIONBOOK", fields)
    const response = await forwardToCloudFunction(CF_URL, payload)

    return jsonResponse(response.status || 200, {
      ok: true,
      data: response.data,
    })
  } catch (error) {
    console.error("submit-notification-book failed:", error.message)
    const status = error.response?.status || 500
    return jsonResponse(status, {
      error: "Notification book submission failed",
      details: error.message,
    })
  }
}
