/**
 * Ładuje widget zgłoszeń dopiero na żądanie (zakładka „Zgłoś błąd” / idle).
 * Konfiguracja: window.CEEA_FEEDBACK_CONFIG + /ceea-feedback-widget.js
 */
let loadingPromise = null

function readConfig() {
  const supabaseUrl = process.env.GATSBY_FEEDBACK_SUPABASE_URL || ""
  const edgeFunctionUrl = process.env.GATSBY_FEEDBACK_EDGE_URL || ""
  const anonKey = process.env.GATSBY_FEEDBACK_ANON_KEY || ""
  const source = process.env.GATSBY_FEEDBACK_SOURCE || "website"
  return { supabaseUrl, edgeFunctionUrl, anonKey, source }
}

export function hasFeedbackWidgetConfig() {
  const { supabaseUrl, edgeFunctionUrl } = readConfig()
  return Boolean(supabaseUrl && edgeFunctionUrl)
}

function hideWidgetLauncher(widget) {
  const trigger = widget?.shadowRoot?.querySelector(".fb-trigger")
  if (!trigger) return
  trigger.style.display = "none"
  trigger.setAttribute("aria-hidden", "true")
  trigger.tabIndex = -1
}

export function loadCeeaFeedbackWidget() {
  if (typeof window === "undefined") {
    return Promise.resolve(null)
  }

  const existing = document.querySelector("ceea-feedback-widget")
  if (existing && typeof existing.open === "function") {
    hideWidgetLauncher(existing)
    return Promise.resolve(existing)
  }

  if (loadingPromise) return loadingPromise

  const { supabaseUrl, edgeFunctionUrl, anonKey, source } = readConfig()
  if (!supabaseUrl || !edgeFunctionUrl) {
    return Promise.reject(new Error("Brak konfiguracji widgetu zgłoszeń"))
  }

  window.CEEA_FEEDBACK_CONFIG = {
    supabaseUrl,
    edgeFunctionUrl,
    anonKey,
    source,
    position: "bottom-right",
    primaryColor: "#0a5566",
    lang: "pl",
  }

  loadingPromise = new Promise((resolve, reject) => {
    const finish = () => {
      const widget = document.querySelector("ceea-feedback-widget")
      hideWidgetLauncher(widget)
      resolve(widget)
    }

    const existingScript = document.querySelector(
      'script[data-ceea-feedback="1"]'
    )
    if (existingScript) {
      if (document.querySelector("ceea-feedback-widget")) {
        finish()
        return
      }
      existingScript.addEventListener("load", finish, { once: true })
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Nie udało się wczytać widgetu zgłoszeń")),
        { once: true }
      )
      return
    }

    const script = document.createElement("script")
    script.src = "/ceea-feedback-widget.js"
    script.async = true
    script.setAttribute("data-ceea-feedback", "1")
    script.onload = finish
    script.onerror = () =>
      reject(new Error("Nie udało się wczytać widgetu zgłoszeń"))
    document.body.appendChild(script)
  }).catch(err => {
    loadingPromise = null
    throw err
  })

  return loadingPromise
}

export function openCeeaFeedbackWidget() {
  return loadCeeaFeedbackWidget().then(widget => {
    hideWidgetLauncher(widget)
    if (widget && typeof widget.open === "function") {
      widget.open()
    }
    return widget
  })
}
