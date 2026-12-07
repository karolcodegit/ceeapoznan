const {
  jsonResponse,
  parseJsonBody,
  createAirtableRecord,
  forwardToCloudFunction,
  sanitizeClientTotal,
} = require("./_shared")

const CF_URL =
  process.env.CF_REGISTER_URL ||
  "https://us-central1-ceea-poznan-426120.cloudfunctions.net/sendgrid"

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" })
  }

  try {
    const payload = parseJsonBody(event)

    // Client Total is untrusted — validate shape only; recompute from CMS IDs when available.
    const trustedTotal = sanitizeClientTotal(payload.total, { fieldName: "Total" })

    const fields = {
      Name: payload.firstName,
      Surname: payload.surName,
      Street: payload.street,
      NumberHome: payload.numberHome,
      ZipCode: payload.zipCode,
      City: payload.city,
      Phone: payload.phone,
      Mail: payload.email,
      Profession: payload.profession,
      NPWZ: payload.profesionNumber,
      Specialist: payload.specjalist == "tak",
      SpecialistAnestezjologii: payload.specialist2 == "tak",
      LastCourse: payload.lastcourse == "tak",
      InvoiceName: payload.invoiceName,
      InvoiceStreet: payload.invoiceStreet,
      InvoiceNumberHome: payload.invoiceNumberHome,
      InvoiceZipCode: payload.invoiceZipCode,
      InvoiceCity: payload.invoiceCity,
      InvoiceNip: payload.invoiceNip,
      YearSpecialist: payload.yearSpecialist,
      Dishes: payload.dishes,
      Birthday: payload.birthday,
      Option1: payload.option1 === true,
      Option2: payload.option2 === true,
      Option3: payload.option3 === true,
      Agree: payload.wyrazamZgode === "on",
      CourseTitle: payload.courseTitle,
      Total: trustedTotal,
    }

    await createAirtableRecord("AIRTABLE_TABLE_NAME", fields)
    const response = await forwardToCloudFunction(CF_URL, {
      ...payload,
      total: trustedTotal,
    })

    return jsonResponse(response.status || 200, {
      ok: true,
      data: response.data,
    })
  } catch (error) {
    console.error("submit-register failed:", error.message)
    const status = error.response?.status || 500
    return jsonResponse(status, {
      error: "Registration submission failed",
      details: error.message,
    })
  }
}
