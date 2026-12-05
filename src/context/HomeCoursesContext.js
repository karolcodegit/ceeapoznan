import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import { apiGet } from "../utils/api"
import homeCoursesSnapshot from "../data/home-courses.snapshot.json"

const snapshotCourses = Array.isArray(homeCoursesSnapshot?.courses)
  ? homeCoursesSnapshot.courses
  : []
const hasSnapshot = snapshotCourses.length > 0

const HomeCoursesContext = createContext({
  status: "loading",
  courses: [],
  activeCourse: null,
  ready: false,
})

/**
 * Jedno źródło prawdy dla kursów „home” (header + homepage).
 * Boot z build-time snapshot (stale) → first paint z prawdziwym kursem;
 * potem apiGet revalidate. `loading` tylko gdy brak snapshotu.
 * Wariantu available/unavailable nie wolno pokazywać w czystym `loading`.
 */
export function HomeCoursesProvider({ children }) {
  const [status, setStatus] = useState(hasSnapshot ? "stale" : "loading")
  const [courses, setCourses] = useState(snapshotCourses)

  useEffect(() => {
    let cancelled = false
    apiGet("/courses?scope=home")
      .then(payload => {
        if (cancelled) return
        setCourses(Array.isArray(payload?.courses) ? payload.courses : [])
        setStatus("ready")
      })
      .catch(() => {
        if (cancelled) return
        // Zachowaj snapshot przy błędzie sieci — bez flasha do pustki.
        if (!hasSnapshot) {
          setCourses([])
        }
        setStatus("error")
      })
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => {
    const activeCourse =
      courses.find(c => c.available === true) || null
    return {
      status,
      courses,
      activeCourse,
      // stale/ready/error = wolno pokazać availability UI (snapshot lub live)
      ready: status !== "loading",
    }
  }, [status, courses])

  return (
    <HomeCoursesContext.Provider value={value}>
      {children}
    </HomeCoursesContext.Provider>
  )
}

export function useHomeCourses() {
  return useContext(HomeCoursesContext)
}

export default HomeCoursesContext
