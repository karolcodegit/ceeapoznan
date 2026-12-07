import axios from "axios"
import { formsApiUrl } from "./formsApi"

/**
 * Browser-safe DatoCMS write helper. Token stays server-side in `post-datocms`.
 * Do not pass DATOCMS / GATSBY_DATOCMS tokens into client bundles.
 */
const postDataToDatoCMS = async form => {
  const response = await axios.post(formsApiUrl("post-datocms"), form, {
    headers: { "Content-Type": "application/json" },
  })

  if (!response.data?.ok) {
    throw new Error("DatoCMS write failed")
  }

  return response.data
}

export default postDataToDatoCMS
