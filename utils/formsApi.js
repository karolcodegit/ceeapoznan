/**
 * Optional absolute origin for Netlify functions when static hosting
 * (e.g. FTP) is separate from the functions host.
 * Public URL only — never put secrets in GATSBY_* vars.
 */
export const formsApiBase = (process.env.GATSBY_FORMS_API_BASE || "").replace(
  /\/$/,
  ""
)

export const formsApiUrl = path =>
  `${formsApiBase}/.netlify/functions/${path.replace(/^\//, "")}`
