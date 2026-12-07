const axios = require("axios")
const { jsonResponse, requireDeploySecret } = require("./_shared")

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" })
  }

  const unauthorized = requireDeploySecret(event)
  if (unauthorized) {
    return unauthorized
  }

  let statusChangeEvent
  try {
    statusChangeEvent = JSON.parse(event.body || "{}")
  } catch (error) {
    return jsonResponse(400, { error: "Invalid JSON body" })
  }

  if (statusChangeEvent.status !== "true") {
    return { statusCode: 200, body: "Status not updated, skipping dispatch" }
  }

  const github_token = process.env.TOKEN_GITHUB
  if (!github_token) {
    return jsonResponse(500, { error: "TOKEN_GITHUB is not configured" })
  }

  const repo = "karolcodegit/ceeapoznan"
  const url = `https://api.github.com/repos/${repo}/dispatches`

  try {
    await axios.post(
      url,
      { event_type: "build_and_deploy" },
      {
        headers: {
          Authorization: `token ${github_token}`,
          Accept: "application/vnd.github.v3+json",
        },
      }
    )
    return { statusCode: 200, body: "Workflow dispatched successfully" }
  } catch (error) {
    console.error("Error dispatching workflow:", error.message)
    return {
      statusCode: 500,
      body: `Error dispatching workflow: ${error.message}`,
    }
  }
}
