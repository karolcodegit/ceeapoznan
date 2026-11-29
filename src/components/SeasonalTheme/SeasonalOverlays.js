import React from "react"
import { useSeasonalTheme } from "./SeasonalThemeContext"
import SeasonalPageEffects from "./SeasonalPageEffects"

/**
 * Globalne akcenty sezonowe (poza pasem tytułu).
 * Śnieg/fajerwerki w pasie: SeasonalBandEffects (TopHeader / PageHeroV2).
 * Strona główna: SeasonalPageEffects (pełny viewport).
 */
const SeasonalOverlays = () => {
  const { theme } = useSeasonalTheme()
  if (!theme?.effect) return null

  return <SeasonalPageEffects />
}

/** Subtelne ozdoby stopki — tylko przy christmas / nye. */
export const SeasonalFooterOrnaments = () => {
  const { theme } = useSeasonalTheme()
  const effect = theme?.effect
  if (!effect) return null

  if (effect === "snow") {
    return (
      <>
        <div
          className="seasonal-footer-ornament seasonal-footer-ornament--flake seasonal-footer-ornament--tl"
          aria-hidden="true"
        >
          <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
            <g stroke="#F5F7FA" strokeWidth="2" strokeLinecap="round">
              <path d="M32 6v52M6 32h52M14 14l36 36M50 14L14 50" />
              <path d="M32 14l6 6-6 6-6-6zM32 38l6 6-6 6-6-6zM14 32l6-6 6 6-6 6zM38 32l6-6 6 6-6 6z" />
            </g>
          </svg>
        </div>
        <div
          className="seasonal-footer-ornament seasonal-footer-ornament--flake seasonal-footer-ornament--br"
          aria-hidden="true"
        >
          <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
            <g stroke="#E8C872" strokeWidth="1.75" strokeLinecap="round" opacity="0.85">
              <path d="M32 8v48M8 32h48M16 16l32 32M48 16L16 48" />
            </g>
          </svg>
        </div>
      </>
    )
  }

  if (effect === "fireworks") {
    return (
      <>
        <div
          className="seasonal-footer-ornament seasonal-footer-ornament--spark seasonal-footer-ornament--tl"
          aria-hidden="true"
        >
          <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
            <g stroke="#F5E6A3" strokeWidth="1.75" strokeLinecap="round">
              <path d="M32 10v12M32 42v12M10 32h12M42 32h12" />
              <path d="M18 18l8 8M38 38l8 8M46 18l-8 8M26 38l-8 8" />
              <circle cx="32" cy="32" r="3" fill="#E8C872" stroke="none" />
            </g>
          </svg>
        </div>
        <div
          className="seasonal-footer-ornament seasonal-footer-ornament--spark seasonal-footer-ornament--br"
          aria-hidden="true"
        >
          <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
            <g stroke="#E8C872" strokeWidth="1.5" strokeLinecap="round">
              <path d="M32 12v8M32 44v8M12 32h8M44 32h8" />
              <path d="M20 20l6 6M38 38l6 6M44 20l-6 6M26 38l-6 6" />
            </g>
          </svg>
        </div>
      </>
    )
  }

  return null
}

export default SeasonalOverlays
