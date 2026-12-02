import React from "react"
import { Provider } from "react-redux"
import { store } from "./src/store/index"
import "./src/styles/global.css"
import "./src/styles/seasonal.css"
import "react-toastify/dist/ReactToastify.css"
import MaintenanceGate from "./src/components/MaintenanceGate";


// InPost GeoWidget: on-demand w ParcelLockerMap (nie przy starcie całej witryny).

const track = path => {
  try {
    const host = window.location.hostname
    if (host !== "ceea.org.pl" && host !== "www.ceea.org.pl") return
    const data = JSON.stringify({ path, referrer: document.referrer || null })
    navigator.sendBeacon(
      "https://panel.ceea.org.pl/api/track",
      new Blob([data], { type: "text/plain" })
    )
  } catch {}
}

export const onInitialClientRender = () => {
  track(window.location.pathname + window.location.search)
}

export const onRouteUpdate = ({ location }) => {
  track(location.pathname + location.search)
}

export const wrapRootElement = ({ element }) => (
  <Provider store={store}>{element}</Provider>
)
export const wrapPageElement = ({ element }) => (
  <MaintenanceGate>{element}</MaintenanceGate>
);