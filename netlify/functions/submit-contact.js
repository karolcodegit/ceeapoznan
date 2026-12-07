const {
  jsonResponse,
  parseJsonBody,
  forwardToCloudFunction,
} = require("./_shared")

const CF_URL =
  process.env.CF_CONTACT_URL ||
  "https://us-central1-ceea-poznan-426120.cloudfunctions.net/sendgrid-contact"

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" })
  }

  try {
    const payload = parseJsonBody(event)
    const response = await forwardToCloudFunction(CF_URL, payload)
    return jsonResponse(response.status || 200, {
      ok: true,
      data: response.data,
    })
  } catch (error) {
    console.error("submit-contact failed:", error.message)
    const status = error.response?.status || 500
    return jsonResponse(status, {
      error: "Contact form submission failed",
      details: error.message,
    })
  }
}
