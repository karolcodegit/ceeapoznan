/**
 * Ładuje CSS+JS InPost GeoWidget raz, dopiero gdy potrzebna mapa paczkomatu.
 */
let loadingPromise = null

export function loadInpostGeowidget() {
  if (typeof window === "undefined") {
    return Promise.resolve()
  }
  if (window.customElements?.get?.("inpost-geowidget")) {
    return Promise.resolve()
  }
  if (loadingPromise) return loadingPromise

  loadingPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-inpost-geowidget="1"]')) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://geowidget.inpost.pl/inpost-geowidget.css"
      link.setAttribute("data-inpost-geowidget", "1")
      document.head.appendChild(link)
    }

    const existing = document.querySelector('script[data-inpost-geowidget="1"]')
    if (existing) {
      if (window.customElements?.get?.("inpost-geowidget")) {
        resolve()
        return
      }
      existing.addEventListener("load", () => resolve(), { once: true })
      existing.addEventListener(
        "error",
        () => reject(new Error("InPost GeoWidget script failed")),
        { once: true }
      )
      return
    }

    const script = document.createElement("script")
    script.src = "https://geowidget.inpost.pl/inpost-geowidget.js"
    script.async = true
    script.setAttribute("data-inpost-geowidget", "1")
    script.onload = () => resolve()
    script.onerror = () => reject(new Error("InPost GeoWidget script failed"))
    document.body.appendChild(script)
  }).catch(err => {
    loadingPromise = null
    throw err
  })

  return loadingPromise
}
