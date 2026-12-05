import React, { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import Title from "../components/Title/Title"
import { setParcelLocker } from "../store/checkout/checkoutSlice"
import { loadInpostGeowidget } from "../utils/loadInpostGeowidget"

/** InPost map lives in a cross-origin iframe with Leaflet.GestureHandling always on. */
function getGeowidgetIframe(hostEl) {
  const widget = hostEl?.querySelector?.("inpost-geowidget")
  return widget?.shadowRoot?.querySelector("iframe") || null
}

function setGeowidgetPointerEvents(hostEl, enabled) {
  const iframe = getGeowidgetIframe(hostEl)
  if (iframe) iframe.style.pointerEvents = enabled ? "auto" : "none"
}

const ParcelLockerMap = () => {
  const dispatch = useDispatch()
  const wrapRef = useRef(null)
  const containerRef = useRef(null)
  const locker = useSelector(s => s.checkout.locker)

  // Jeśli paczkomat już wybrany (powrót na stronę / localStorage) – startuj ze zwiniętą mapą
  const [collapsed, setCollapsed] = useState(false)
  const [widgetStatus, setWidgetStatus] = useState("loading") // loading | ready | error
  // Click-to-activate: page scroll never hits the iframe → grey ⌘+scroll overlay can't stick.
  const [mapActive, setMapActive] = useState(false)

  useEffect(() => {
    if (locker) setCollapsed(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    let cancelled = false
    let geowidget = null
    const host = containerRef.current

    setWidgetStatus("loading")
    loadInpostGeowidget()
      .then(() => {
        if (cancelled || !host) return
        geowidget = document.createElement("inpost-geowidget")
        geowidget.setAttribute("token", process.env.GATSBY_INPOST_API)
        geowidget.setAttribute("language", "pl")
        geowidget.setAttribute("config", "parcelCollect")
        host.innerHTML = ""
        host.appendChild(geowidget)

        geowidget.addEventListener("inpost.geowidget.init", event => {
          // Iframe may appear slightly after init — gate wheel until user activates.
          setGeowidgetPointerEvents(host, false)
          // Retry briefly in case shadow iframe mounts async.
          const retries = [50, 200, 500, 1000]
          retries.forEach(ms => {
            window.setTimeout(() => {
              if (!cancelled && !mapActive) setGeowidgetPointerEvents(host, false)
            }, ms)
          })

          event.detail.api.addPointSelectedCallback(point => {
            dispatch(
              setParcelLocker({
                name: point.name,
                code: point.name,
                address: point.address_details,
              })
            )
            setCollapsed(true)
            setMapActive(false)
          })
        })
        if (!cancelled) setWidgetStatus("ready")
      })
      .catch(() => {
        if (!cancelled) setWidgetStatus("error")
      })

    return () => {
      cancelled = true
      if (host) host.innerHTML = ""
      geowidget = null
    }
    // mapActive intentionally omitted — init should not re-run on activate
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  useEffect(() => {
    if (collapsed) {
      setMapActive(false)
      return
    }
    setGeowidgetPointerEvents(containerRef.current, mapActive)
  }, [mapActive, collapsed, widgetStatus])

  const activateMap = () => setMapActive(true)
  const deactivateMap = () => setMapActive(false)

  return (
    <div className="w-full">
      <Title tag="h4" padding className="text-center">
        Mapa Paczkomatów
      </Title>

      {widgetStatus === "loading" && !collapsed && (
        <p className="mb-2 text-center text-sm text-gray-500 dark:text-gray-400">
          Ładowanie mapy paczkomatów…
        </p>
      )}
      {widgetStatus === "error" && !collapsed && (
        <p className="mb-2 text-center text-sm text-red-600 dark:text-red-400">
          Nie udało się załadować mapy InPost. Odśwież stronę lub wybierz kuriera.
        </p>
      )}

      <div
        ref={wrapRef}
        className={`relative w-full ${collapsed ? "hidden" : ""}`}
        onMouseLeave={deactivateMap}
      >
        <div
          ref={containerRef}
          className="responsive-geowidget h-[600px] max-h-[600px] w-full overflow-hidden rounded-xl border border-gray-200 dark:border-slate-600"
        />

        {!mapActive && widgetStatus === "ready" && (
          <button
            type="button"
            onClick={activateMap}
            className="absolute inset-0 z-10 flex cursor-pointer items-end justify-center bg-transparent pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
            aria-label="Kliknij, aby użyć mapy paczkomatów"
          >
            <span className="pointer-events-none rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-sm font-semibold text-[#002C7C] shadow-sm dark:border-slate-600 dark:bg-slate-900/95 dark:text-sky-200">
              Kliknij, aby użyć mapy
            </span>
          </button>
        )}
      </div>

      {locker && (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-slate-600 dark:bg-slate-700/40 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Wybrany paczkomat:
            </p>
            <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">
              <strong>{locker.name}</strong>
              <span className="text-gray-400 dark:text-gray-500"> · </span>
              {locker.address?.street} {locker.address?.building_number},{" "}
              {locker.address?.post_code} {locker.address?.city}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCollapsed(false)
              setMapActive(false)
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-indigo-200 px-4 py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-50 dark:border-indigo-500/30 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            Zmień paczkomat
          </button>
        </div>
      )}
    </div>
  )
}

export default ParcelLockerMap
