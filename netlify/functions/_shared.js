const Airtable = require("airtable")
const axios = require("axios")

const jsonResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify(body),
})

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

const parseJsonBody = event => {
  if (!event.body) {
    throw new Error("Missing request body")
  }
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : event.body
  return JSON.parse(raw)
}

const getAirtableTable = tableEnvName => {
  const apiKey = process.env.AIRTABLE_ACCESS_TOKEN
  const baseId = process.env.AIRTABLE_BASE_ID
  const tableName = process.env[tableEnvName]
  if (!apiKey || !baseId || !tableName) {
    throw new Error(`Missing Airtable env: AIRTABLE_ACCESS_TOKEN, AIRTABLE_BASE_ID, or ${tableEnvName}`)
  }
  return new Airtable({ apiKey }).base(baseId)(tableName)
}

const createAirtableRecord = (tableEnvName, fields) =>
  new Promise((resolve, reject) => {
    const table = getAirtableTable(tableEnvName)
    table.create([{ fields }], (err, records) => {
      if (err) {
        reject(err)
        return
      }
      resolve(records)
    })
  })

const forwardToCloudFunction = async (cloudFunctionUrl, payload) => {
  const apiToken = process.env.API_TOKEN
  if (!apiToken) {
    throw new Error("API_TOKEN is not configured")
  }
  if (!cloudFunctionUrl) {
    throw new Error("Cloud Function URL is not configured")
  }
  return axios.post(cloudFunctionUrl, payload, {
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
  })
}

/**
 * Client-supplied totals are untrusted. Keep a finite positive number for
 * bookkeeping, but never treat it as authoritative pricing.
 */
const sanitizeClientTotal = (value, { fieldName = "Total", max = 100000 } = {}) => {
  const numeric = typeof value === "number" ? value : parseFloat(value)
  if (!Number.isFinite(numeric) || numeric < 0 || numeric > max) {
    throw new Error(`Invalid client ${fieldName}; must be a finite number between 0 and ${max}`)
  }
  return Math.round(numeric * 100) / 100
}

const sanitizeQuantity = value => {
  const qty = parseInt(value, 10)
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
    throw new Error("Invalid quantity; must be an integer from 1 to 20")
  }
  return qty
}

module.exports = {
  jsonResponse,
  requireDeploySecret,
  parseJsonBody,
  createAirtableRecord,
  forwardToCloudFunction,
  sanitizeClientTotal,
  sanitizeQuantity,
}
