const fs = require("fs")
const path = require("path")

const CACHE_FILE = path.join(
  process.cwd(),
  ".cache",
  "ceea-course-sitemap-paths.json"
)

function readCache() {
  try {
    if (!fs.existsSync(CACHE_FILE)) return { paths: [], entries: [] }
    const raw = fs.readFileSync(CACHE_FILE, "utf8")
    const data = JSON.parse(raw)
    return {
      paths: Array.isArray(data.paths) ? data.paths : [],
      entries: Array.isArray(data.entries) ? data.entries : [],
    }
  } catch {
    return { paths: [], entries: [] }
  }
}

/** Ścieżki kursów zapisane przez gatsby-node (onPreBootstrap). */
function getCourseSitemapPaths() {
  return readCache().paths
}

/** Wpisy z title/slug do createPages + Head SEO. */
function getCourseSitemapEntries() {
  return readCache().entries
}

/**
 * @param {string[]|{path:string,title?:string,slug?:string,year?:string,sub?:string}[]} pathsOrEntries
 */
function writeCourseSitemapPaths(pathsOrEntries) {
  const dir = path.dirname(CACHE_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

  let paths = []
  let entries = []

  if (
    Array.isArray(pathsOrEntries) &&
    pathsOrEntries.length > 0 &&
    typeof pathsOrEntries[0] === "object" &&
    pathsOrEntries[0] != null &&
    "path" in pathsOrEntries[0]
  ) {
    entries = pathsOrEntries.map(e => ({
      path: e.path,
      title: e.title || "",
      slug: e.slug || "",
      year: e.year || "",
      sub: e.sub || "",
    }))
    paths = entries.map(e => e.path)
  } else {
    paths = Array.isArray(pathsOrEntries) ? pathsOrEntries : []
    entries = []
  }

  fs.writeFileSync(
    CACHE_FILE,
    JSON.stringify(
      { paths, entries, generatedAt: new Date().toISOString() },
      null,
      0
    ),
    "utf8"
  )
}

module.exports = {
  getCourseSitemapPaths,
  getCourseSitemapEntries,
  writeCourseSitemapPaths,
  CACHE_FILE,
}
