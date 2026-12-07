import React, { useEffect, useRef, useState } from "react"
import Title from "../components/Title/Title"
import Button from "../components/Button/Button"

const INPOST_CSS = "https://geowidget.inpost.pl/inpost-geowidget.css"
const INPOST_JS = "https://geowidget.inpost.pl/inpost-geowidget.js"

const loadInPostAssets = () =>
  new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      resolve()
      return
    }

    if (!document.querySelector(`link[href="${INPOST_CSS}"]`)) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = INPOST_CSS
      document.head.appendChild(link)
    }

    const existingScript = document.querySelector(`script[src="${INPOST_JS}"]`)
    if (window.customElements?.get("inpost-geowidget")) {
      resolve()
      return
    }

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true })
      existingScript.addEventListener("error", reject, { once: true })
      return
    }

    const script = document.createElement("script")
    script.src = INPOST_JS
    script.defer = true
    script.onload = () => resolve()
    script.onerror = reject
    document.body.appendChild(script)
  })

const ParcelLockerMap = ({ setForm }) => {
  const geowidgetContainerRef = useRef(null);
  const [isGeoWidgetVisible, setIsGeoWidgetVisible] = useState(true);
  const [isButtonVisible, setIsButtonVisible] = useState(false); // Dodajemy stan do ukrywania/wyświetlania przycisku

  useEffect(() => {
    let cancelled = false

    const mountWidget = async () => {
      if (!isGeoWidgetVisible || !geowidgetContainerRef.current) {
        if (!isGeoWidgetVisible && geowidgetContainerRef.current) {
          geowidgetContainerRef.current.innerHTML = ""
        }
        return
      }

      try {
        await loadInPostAssets()
      } catch (error) {
        console.error("Failed to load InPost GeoWidget:", error)
        return
      }

      if (cancelled || !geowidgetContainerRef.current) {
        return
      }

      const geowidget = document.createElement("inpost-geowidget");
      geowidget.setAttribute("token", process.env.GATSBY_INPOST_API);
      geowidget.setAttribute("language", "pl");
      geowidget.setAttribute("config", "parcelCollect");
      geowidget.setAttribute("id", "geowidget");

      geowidgetContainerRef.current.innerHTML = ""; // Usuwanie poprzednich instancji
      geowidgetContainerRef.current.appendChild(geowidget);

      // Nasłuchiwanie inicjalizacji widgetu
      geowidget.addEventListener("inpost.geowidget.init", (event) => {
        const api = event.detail.api;

        api.addPointSelectedCallback((selectedPoint) => {
          const { name, address_details } = selectedPoint;

          // Aktualizacja formularza
          setForm((prevForm) => ({
            ...prevForm,
            parcelLocker: {
              name,
              address: address_details,
            },
          }));

          // Zamknięcie mapy
          setIsGeoWidgetVisible(false);
          setIsButtonVisible(true); // Ustawienie widoczności przycisku
        });
      });
    }

    mountWidget()

    return () => {
      cancelled = true
    }
  }, [isGeoWidgetVisible, setForm]);

  return (
    <div className="w-full">
      <Title tag="h4" padding className="text-center">
        Mapa Paczkomatów
      </Title>
      {isGeoWidgetVisible ? (
        <div
          ref={geowidgetContainerRef}
          className="responsive-geowidget w-full h-[800px] max-h-[800px] overflow-hidden"
        ></div>
      ) : null} {/* Mapa będzie ukryta, ale tylko przycisk będzie widoczny */}
      
      {isButtonVisible && (
        <div className="text-center mt-4">
          <Button type="button" onClick={() => setIsGeoWidgetVisible(true)} className="btn btn-primary">
            Wybierz inny paczkomat
          </Button>
        </div>
      )}
    </div>
  );
};


export default ParcelLockerMap;