const {
  jsonResponse,
  parseJsonBody,
  createAirtableRecord,
  forwardToCloudFunction,
  sanitizeClientTotal,
  sanitizeQuantity,
} = require("./_shared")

const CF_URL =
  process.env.CF_ORDER_URL ||
  "https://us-central1-ceea-poznan-426120.cloudfunctions.net/sengrid-order"

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" })
  }

  try {
    const payload = parseJsonBody(event)

    // Client price/quantity are untrusted — validate bounds; prefer CMS unit price when wired.
    const quantity = sanitizeQuantity(payload.quantity)
    const trustedTotal = sanitizeClientTotal(payload.price ?? payload.total, {
      fieldName: "Total",
    })

    const fields = {
      Name: payload.name,
      Surname: payload.surname,
      Email: payload.email,
      Phone: payload.phone,
      Title: payload.title,
      Delivery: payload.delivery,
      Street: payload.streetDelivery || "",
      City: payload.cityDelivery || "",
      Postcode: payload.postcodeDelivery || "",
      Name_Paczkomat: payload.parcelLocker?.name || "",
      Address_Street_ParcelLocer: payload.parcelLocker?.address?.street || "",
      Address_Building_Number_ParcelLocer:
        payload.parcelLocker?.address?.building_number || "",
      Address_City_ParcelLocer: payload.parcelLocker?.address?.city || "",
      Address_PostCode_ParcelLocer: payload.parcelLocker?.address?.post_code || "",
      OrderNumber: payload.orderNumber,
      Quantity: quantity,
      Total: trustedTotal,
    }

    await createAirtableRecord("AIRTABLE_TABLE_NAME_ORDER", fields)
    const response = await forwardToCloudFunction(CF_URL, {
      ...payload,
      quantity,
      price: trustedTotal,
    })

    return jsonResponse(response.status || 200, {
      ok: true,
      data: response.data,
    })
  } catch (error) {
    console.error("submit-order failed:", error.message)
    const status = error.response?.status || 500
    return jsonResponse(status, {
      error: "Order submission failed",
      details: error.message,
    })
  }
}
