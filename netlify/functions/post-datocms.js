const axios = require("axios")
const { jsonResponse, parseJsonBody } = require("./_shared")

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" })
  }

  try {
    const form = parseJsonBody(event)
    const token = process.env.DATOCMS_API_TOKEN
    if (!token) {
      return jsonResponse(500, { error: "DATOCMS_API_TOKEN is not configured" })
    }

    const response = await axios.post(
      "https://graphql.datocms.com/",
      {
        query: `
          mutation CreateRegisterForm($data: RegisterformModelInput!) {
            createformegister(data: $data) {
              id
              firstname
              surname
            }
          }
        `,
        variables: { data: form },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Api-Version": "3",
        },
      }
    )

    const createdRecord = response.data?.data?.createRegisterForm
    if (!createdRecord?.id) {
      return jsonResponse(502, {
        error: "Unexpected DatoCMS response",
        data: response.data,
      })
    }

    return jsonResponse(200, { ok: true, data: createdRecord })
  } catch (error) {
    console.error("post-datocms failed:", error.message)
    const status = error.response?.status || 500
    return jsonResponse(status, {
      error: "DatoCMS write failed",
      details: error.message,
    })
  }
}
