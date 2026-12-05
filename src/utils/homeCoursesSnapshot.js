const fs = require("fs")
const path = require("path")

const SNAPSHOT_FILE = path.join(
  process.cwd(),
  "src/data/home-courses.snapshot.json"
)

function slimCourse(c) {
  if (!c || typeof c !== "object") return null
  return {
    course_id: c.course_id ?? null,
    title: c.title || "",
    available: c.available === true,
    is_next: c.is_next === true,
    date_label: c.date_label || null,
    start_date: c.start_date || null,
    home_description: c.home_description || null,
    info_description: c.info_description || null,
    image_url: c.image_url || null,
    course_number: c.course_number ?? null,
    language: c.language || null,
    is_online: !!c.is_online,
  }
}

/**
 * Snapshot kursów home (build-time) → first paint bez flasha.
 * @param {{ courses?: unknown[] }|unknown[]} payload
 */
function writeHomeCoursesSnapshot(payload) {
  const dir = path.dirname(SNAPSHOT_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

  const raw = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.courses)
      ? payload.courses
      : []

  const courses = raw.map(slimCourse).filter(c => c && c.title)

  fs.writeFileSync(
    SNAPSHOT_FILE,
    JSON.stringify(
      { courses, generatedAt: new Date().toISOString() },
      null,
      2
    ),
    "utf8"
  )
}

module.exports = {
  writeHomeCoursesSnapshot,
  SNAPSHOT_FILE,
}
