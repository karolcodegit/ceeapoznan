import React, { useMemo } from "react"
import { useLocation } from "@reach/router"
import { useSeasonalTheme } from "./SeasonalThemeContext"

/**
 * Pełnoekranowy śnieg / fajerwerki na stronie głównej
 * (podstrony mają efekty tylko w niebieskim pasie tytułu).
 */
const SeasonalPageEffects = () => {
  const { themeId, theme } = useSeasonalTheme()
  const location = useLocation()
  const effect = theme?.effect

  const normalizedPath = (location.pathname || "/").replace(/\/+$/, "") || "/"
  const isHome = normalizedPath === "/"

  const snowflakes = useMemo(() => {
    if (effect !== "snow") return []
    return Array.from({ length: 42 }, (_, i) => ({
      i,
      left: (i * 2.41 + (i % 7) * 0.9) % 100,
      size: 2 + (i % 5),
      duration: 9 + (i % 11) * 0.95,
      delay: (i % 14) * 0.55,
      drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 8)),
    }))
  }, [effect])

  const bursts = useMemo(() => {
    if (effect !== "fireworks") return []
    return Array.from({ length: 9 }, (_, i) => ({
      i,
      left: 8 + ((i * 11) % 84),
      top: 12 + ((i * 19) % 70),
      delay: i * 0.75,
      hue: [42, 200, 320, 160, 25, 280, 50, 190, 10][i % 9],
    }))
  }, [effect])

  if (!isHome || !themeId || !effect) return null

  if (effect === "snow") {
    return (
      <div
        className="seasonal-page-fx seasonal-page-fx--snow"
        aria-hidden="true"
      >
        {snowflakes.map(f => (
          <span
            key={f.i}
            className="seasonal-snowflake seasonal-snowflake--page"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--snow-drift": `${f.drift}px`,
            }}
          />
        ))}
      </div>
    )
  }

  if (effect === "fireworks") {
    return (
      <div
        className="seasonal-page-fx seasonal-page-fx--fireworks"
        aria-hidden="true"
      >
        {bursts.map(b => (
          <span
            key={b.i}
            className="seasonal-firework seasonal-firework--page"
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              animationDelay: `${b.delay}s`,
              "--fw-hue": b.hue,
            }}
          />
        ))}
      </div>
    )
  }

  return null
}

export default SeasonalPageEffects
