/**
 * Wspólne SEO dla tras kursów (CSR catch-all + createPages).
 */

const SITE = "https://ceea.org.pl"

/** Czy ścieżka to placeholder Gatsby splat (`/kursy/[...]/`)? */
function isGatsbySplatPath(pathname = "") {
  return /\[[^\]]*\]/.test(String(pathname))
}

/** Wykryj sub-trasę z pathname. */
function detectCourseSub(pathname = "") {
  const segments = String(pathname).split("/").filter(Boolean)
  const last = (segments[segments.length - 1] || "").toLowerCase()
  if (last === "formularz-wyslany") return "formularz-wyslany"
  if (last === "rejestracja") return "rejestracja"
  if (last === "szczegoly") return "szczegoly"
  return ""
}

function isPrivateCoursePath(pathname = "") {
  return /\/(rejestracja|formularz-wyslany)\/?$/i.test(String(pathname))
}

/** Kanoniczny path z trailing slash (bez origin). */
function normalizeCoursePathname(pathname = "/kursy/") {
  let path = String(pathname || "/kursy/")
  if (!path.startsWith("/")) path = `/${path}`
  if (isGatsbySplatPath(path)) return "/kursy/"
  if (path === "/") return "/"
  return path.replace(/\/?$/, "/")
}

/** Publiczna strona kursu (bez /szczegoly|/rejestracja|/formularz-wyslany). */
function parentCoursePath(pathname = "") {
  return normalizeCoursePathname(pathname).replace(
    /(szczegoly|rejestracja|formularz-wyslany)\/$/i,
    ""
  )
}

function humanizeSlug(slug) {
  if (!slug) return null
  const s = String(slug).replace(/_/g, " ").trim()
  if (!s) return null
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/**
 * Pełny document title (z brandem) — absoluteTitle w Seo.
 * @param {{ title?: string }|null} course
 * @param {string} sub
 */
function courseDocumentTitle(course, sub = "") {
  if (!course?.title) return null
  if (sub === "szczegoly") return `${course.title} — szczegóły | CEEA Poznań`
  if (sub === "rejestracja") return `Rejestracja — ${course.title} | CEEA Poznań`
  if (sub === "formularz-wyslany") return `Formularz wysłany | CEEA Poznań`
  return `${course.title} | CEEA Poznań`
}

function courseSeoDescription(courseTitle, sub = "") {
  const name = (courseTitle || "").trim() || "Kurs CEEA"
  if (sub === "szczegoly") {
    return `${name} — szczegóły kursu Regionalnego Centrum CEEA w Poznaniu: program, warunki uczestnictwa i informacje praktyczne.`
  }
  if (sub === "rejestracja") {
    return `Formularz zapisu na kurs „${name}” — Regionalne Centrum CEEA w Poznaniu.`
  }
  if (sub === "formularz-wyslany") {
    return `Potwierdzenie wysłania formularza zgłoszeniowego na kurs CEEA Poznań.`
  }
  return `${name} — kurs anestezjologii Regionalnego Centrum CEEA w Poznaniu. Program, terminy i zapisy dla lekarzy specjalistów oraz rezydentów.`
}

/**
 * Meta z pageContext (build) lub z pathname (slug).
 */
function resolveCourseSeo({ pathname, pageContext } = {}) {
  const ctxPath = pageContext?.coursePath
  const rawPath = pathname || ctxPath || "/kursy/"
  // SSR shell splat `/kursy/[...]/ bez pageContext — nie indeksować fallbacku
  const splatFallback = isGatsbySplatPath(rawPath) && !ctxPath
  const path = normalizeCoursePathname(
    isGatsbySplatPath(rawPath) && ctxPath ? ctxPath : rawPath
  )
  const sub =
    pageContext?.courseSub ||
    detectCourseSub(path) ||
    detectCourseSub(ctxPath || "") ||
    ""
  const privatePath = isPrivateCoursePath(path) || isPrivateCoursePath(ctxPath || "")

  const ctxTitle = pageContext?.courseTitle
  const slug = path.split("/").filter(Boolean)[2] || ""
  const fallbackTitle = ctxTitle || humanizeSlug(slug)

  let title
  let description
  let absoluteTitle = false

  if (fallbackTitle) {
    absoluteTitle = true
    title =
      courseDocumentTitle({ title: fallbackTitle }, sub) ||
      `${fallbackTitle} | CEEA Poznań`
    description = courseSeoDescription(fallbackTitle, sub)
  } else {
    title = privatePath ? "Rejestracja na kurs" : "Kurs CEEA Poznań"
    description = privatePath
      ? "Formularz zapisu na kurs Regionalnego Centrum CEEA w Poznaniu."
      : "Kurs anestezjologii Regionalnego Centrum CEEA w Poznaniu — program, terminy i zapisy dla lekarzy specjalistów oraz rezydentów."
  }

  // /szczegoly/ i trasy transakcyjne → canonical na publiczną stronę kursu
  const canonicalPath =
    sub === "szczegoly" || privatePath ? parentCoursePath(path) : path

  return {
    path: canonicalPath,
    sub,
    title,
    description,
    absoluteTitle,
    robots:
      privatePath || splatFallback ? "noindex,nofollow" : "index,follow",
    canonicalHref:
      canonicalPath === "/" ? `${SITE}/` : `${SITE}${canonicalPath}`,
  }
}

/**
 * Aktualizacja meta w DOM po dociągnięciu kursu (CSR) — title/canonical/og.
 */
function syncCourseSeoDom({ title, description, pathname }) {
  if (typeof document === "undefined") return
  const seo = resolveCourseSeo({ pathname })
  const href = seo.canonicalHref

  if (title) document.title = title

  const setMeta = (selector, attr, value) => {
    if (!value) return
    const el = document.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }

  setMeta('meta[name="description"]', "content", description)
  setMeta('meta[name="robots"]', "content", seo.robots)
  setMeta('meta[property="og:title"]', "content", title)
  setMeta('meta[property="og:description"]', "content", description)
  setMeta('meta[property="og:url"]', "content", href)
  setMeta('meta[name="twitter:title"]', "content", title)
  setMeta('meta[name="twitter:description"]', "content", description)

  const link = document.querySelector('link[rel="canonical"]')
  if (link) {
    link.setAttribute("href", href)
  } else if (href) {
    const created = document.createElement("link")
    created.setAttribute("rel", "canonical")
    created.setAttribute("href", href)
    document.head.appendChild(created)
  }
}

/** JSON-LD Course dla stron kursów (publicznych). */
function buildCourseJsonLd({ title, path, description } = {}) {
  if (!title || isPrivateCoursePath(path || "")) return null
  const url =
    path === "/" || !path
      ? `${SITE}/kursy/`
      : `${SITE}${normalizeCoursePathname(path)}`
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: title,
    description:
      description ||
      courseSeoDescription(title, detectCourseSub(path || "")),
    url,
    provider: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "CEEA Poznań – Regionalne Centrum CEEA",
      url: `${SITE}/`,
    },
    inLanguage: "pl-PL",
    isAccessibleForFree: false,
  }
}

module.exports = {
  SITE,
  isGatsbySplatPath,
  detectCourseSub,
  isPrivateCoursePath,
  normalizeCoursePathname,
  parentCoursePath,
  humanizeSlug,
  courseDocumentTitle,
  courseSeoDescription,
  resolveCourseSeo,
  syncCourseSeoDom,
  buildCourseJsonLd,
}
