import React from "react"
import { Provider } from "react-redux"
import { store } from "./src/store"

export const wrapRootElement = ({ element }) => (
  <Provider store={store}>{element}</Provider>
)

export const onRenderBody = ({ setHtmlAttributes }) => {
  setHtmlAttributes({ lang: `pl` })
  // InPost GeoWidget: tylko on-demand w ParcelLockerMap (nie globalnie).
}
