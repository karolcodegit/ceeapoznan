const jsonResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify(body),
})

/** Require shared secret for deploy-trigger Netlify functions. */
const requireDeploySecret = event => {
  const expected = process.env.CEEA_DEPLOY_SECRET
  if (!expected) {
    return jsonResponse(500, { error: "CEEA_DEPLOY_SECRET is not configured" })
  }
  const provided = event.headers["x-ceea-deploy-secret"]
  if (!provided || provided !== expected) {
    return jsonResponse(401, { error: "Unauthorized" })
  }
  return null
}

module.exports = {
  jsonResponse,
  requireDeploySecret,
}
