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

  const repository_dispatch = {
    event_type: "build_and_deploy",
  }

  const github_token = process.env.TOKEN_GITHUB
  const repo = "karolcodegit/ceeapoznan"
  const url = `https://api.github.com/repos/${repo}/dispatches`

  if (!github_token) {
    return jsonResponse(500, { error: "TOKEN_GITHUB is not configured" })
  }

  try {
    await axios.post(url, repository_dispatch, {
      headers: {
        Authorization: `token ${github_token}`,
        Accept: "application/vnd.github.v3+json",
      },
    })
    return { statusCode: 200, body: "Workflow dispatched successfully" }
  } catch (error) {
    console.error("Error details:", error.message)
    console.error("Error stack:", error.stack)
    return {
      statusCode: 500,
      body: `Error dispatching workflow: ${error.message}`,
    }
  }
}
