import React, { useEffect, useRef, useState } from "react"
import { BugAntIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline"
import { toast } from "sonner"
import {
  hasFeedbackWidgetConfig,
  loadCeeaFeedbackWidget,
  openCeeaFeedbackWidget,
} from "../../utils/loadCeeaFeedbackWidget"

const FADED_OPACITY = 0.42

const tabBase =
  "fixed z-[60] flex items-center justify-center border border-r-0 border-white/25 bg-gradient-to-b from-[#0a5566] to-[#1a6f88] text-white shadow-lg shadow-slate-900/20 " +
  "rounded-l-xl hover:from-[#127a86] hover:to-[#1a6f88] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 " +
  "dark:border-slate-500 dark:from-slate-800 dark:to-slate-700 dark:focus-visible:ring-offset-slate-900"

const EdgeTools = ({ darkMode, onToggleTheme }) => {
  const [reduceMotion, setReduceMotion] = useState(false)
  const [faded, setFaded] = useState(false)
  const [reportBusy, setReportBusy] = useState(false)
  const idleTimer = useRef(null)
  const lastY = useRef(0)

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduceMotion(mq.matches)
    apply()
    mq.addEventListener?.("change", apply)
    return () => mq.removeEventListener?.("change", apply)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    const idle = window.requestIdleCallback || (cb => window.setTimeout(cb, 1800))
    const cancel = window.cancelIdleCallback || window.clearTimeout
    const id = idle(() => {
      if (hasFeedbackWidgetConfig()) {
        loadCeeaFeedbackWidget().catch(() => {})
      }
    })
    return () => cancel(id)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    const scroller = document.getElementById("___gatsby") || window
    const readY = () =>
      scroller === window ? window.scrollY : scroller.scrollTop

    lastY.current = readY()

    const restore = () => setFaded(false)

    const onScroll = () => {
      const y = readY()
      const delta = y - lastY.current
      lastY.current = y
      if (delta > 6) setFaded(true)
      if (delta < -6) setFaded(false)
      window.clearTimeout(idleTimer.current)
      idleTimer.current = window.setTimeout(restore, 700)
    }

    scroller.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      scroller.removeEventListener("scroll", onScroll)
      window.clearTimeout(idleTimer.current)
    }
  }, [])

  const handleReport = async () => {
    if (!hasFeedbackWidgetConfig()) {
      toast.error("Zgłaszanie błędów nie jest jeszcze skonfigurowane.")
      return
    }
    setReportBusy(true)
    try {
      await openCeeaFeedbackWidget()
    } catch (err) {
      toast.error(err?.message || "Nie udało się otworzyć formularza zgłoszenia.")
    } finally {
      setReportBusy(false)
    }
  }

  const motion = reduceMotion ? "" : "transition-[transform,opacity] duration-200 ease-out"
  const nudge = reduceMotion
    ? ""
    : "md:hover:-translate-x-1.5 md:focus-visible:-translate-x-1.5"
  const fadeStyle = {
    opacity: faded ? FADED_OPACITY : 1,
    right: "env(safe-area-inset-right, 0px)",
  }

  return (
    <>
      <button
        type="button"
        onClick={onToggleTheme}
        className={`${tabBase} ${motion} ${nudge} h-11 w-11`}
        style={{
          ...fadeStyle,
          top: "calc(38% + env(safe-area-inset-top, 0px))",
        }}
        aria-label={darkMode ? "Włącz jasny motyw" : "Włącz ciemny motyw"}
        aria-pressed={darkMode}
      >
        {darkMode ? (
          <SunIcon className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MoonIcon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={handleReport}
        disabled={reportBusy}
        className={`${tabBase} ${motion} ${nudge} min-h-[7.5rem] w-11 flex-col gap-1.5 px-0 py-3 disabled:opacity-70`}
        style={{
          ...fadeStyle,
          top: "calc(38% + 3.25rem + env(safe-area-inset-top, 0px))",
        }}
        aria-label="Zgłoś błąd"
      >
        <BugAntIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span
          className="text-[11px] font-semibold tracking-wide"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Zgłoś błąd
        </span>
      </button>
    </>
  )
}

export default EdgeTools
