import * as React from "react"
import { Suspense } from "react"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { graphql } from "gatsby"
import Seo from "../components/seo"
import { slugify } from "../utils/slugify"
import { getYearFromDate } from "../utils/getYearFromDate"
import { motion } from "framer-motion"
import { Link } from "gatsby"
import HeroParallax from "../components/Hero/HeroParallax"
import { useHomeCourses } from "../context/HomeCoursesContext"
import { menuLinks } from "../components/Menu"

const SponsorsSection = React.lazy(() =>
  import("../components/Sponsors/SponsorsSection")
)

const cld = (url, w) =>
  url && url.includes("res.cloudinary.com")
    ? url.replace("/upload/", `/upload/w_${w},q_auto,f_auto/`)
    : url

const TRUST_LINE =
  "Pierwszy ośrodek CEEA w Polsce · od 1995 · EBM · warsztaty praktyczne"

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Wykłady i dyskusja",
    text: "Sesje z ekspertami i praktykami — konfrontacja doświadczeń w gronie lekarzy.",
  },
  {
    n: "02",
    title: "Warsztat praktyczny",
    text: "Aspekt praktyczny w programie (np. ultrasonografia) — ograniczona liczba miejsc.",
  },
  {
    n: "03",
    title: "Skrypt / książka",
    text: "Podsumowanie kursu w pakiecie powitalnym — oferta także w sekcji Książki.",
  },
]

const WHY_ITEMS = [
  {
    key: "Collaborative_learning_environment",
    title: "Wymiana doświadczeń między praktykami i ekspertami",
    desc: "Każdorazowo w kursach CEEA uczestniczy grono kilkudziesięciu lekarzy – znakomitych ekspertów, doświadczonych praktyków a także początkujących rezydentów. Podczas wielu sesji wykładowych wywiązują się interesujące dyskusje i konfrontacje różnych doświadczeń i punktów widzenia.",
  },
  {
    key: "rozwoj-umiejetnosci",
    title: "Aktualna wiedza medyczna oparta o EBM oraz doświadczenie",
    desc: "Wierzymy, że u podstaw nowoczesnej anestezjologii i intensywnej terapii stoją dowody naukowe wskazujące na skuteczność naszego postępowania, dlatego przedstawiana wiedza opiera się na aktualnych wytycznych i rekomendacjach, uzupełniona praktycznymi wskazówkami budowanymi na latach doświadczeń klinicznych naszych wykładowców.",
  },
  {
    key: "Creativity_and_innovation",
    title: "Warsztaty praktyczne",
    desc: "W programie bogatym w sesje teoretyczne musi znaleźć się miejsce na aspekt praktyczny. Podczas każdego kursu odbywa się spotkanie warsztatowe, np. poświęcone wykorzystaniu ultrasonografii w anestezji regionalnej wybranych okolic ciała. Z uwagi na ograniczone możliwości czasowe liczba miejsc na udział w warsztatach jest ograniczona.",
  },
]

const booksCopy =
  menuLinks.find(l => l.to === "/ksiazki/")?.description ||
  "Niezmiennie od wielu lat każdy kurs CEEA znajduje swoje podsumowanie pod postacią skryptu, który otrzymuje każdy uczestnik kursu w ramach pakietu powitalnego. Jeśli są Państwo zainteresowani nabyciem naszych książek zapraszamy do kontaktu."

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
}

const IndexPage = ({ data }) => {
  const {
    courses,
    activeCourse: currentCourse,
    ready: coursesReady,
  } = useHomeCourses()

  const futureCourses = courses.filter(c => c.is_next === true).slice(0, 3)

  const regCourse = currentCourse || courses[0]
  const websiteRegister = regCourse
    ? `/kursy/${getYearFromDate(
        regCourse.start_date || regCourse.date_label
      )}/${slugify(regCourse.title)}/rejestracja`
    : "#"

  const courseDetailsPath =
    currentCourse &&
    `/kursy/${getYearFromDate(
      currentCourse.start_date || currentCourse.date_label
    )}/${slugify(currentCourse.title)}/szczegoly`

  const homeImages = Object.fromEntries(
    (data.allFile?.edges || []).map(({ node }) => [
      node.name,
      getImage(node.childImageSharp),
    ])
  )

  return (
    <>
      <div className="overflow-x-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-gray-100">
        <HeroParallax
          currentCourse={currentCourse}
          websiteRegister={websiteRegister}
          defaultImage={data.defaultImage}
          coursesReady={coursesReady}
        />

        {/* Linia zaufania — typografia, bez kart */}
        <section
          className="border-y border-slate-200/80 bg-slate-50 px-4 py-5 sm:px-6 sm:py-6 dark:border-slate-700 dark:bg-slate-950"
          aria-label="Ośrodek CEEA"
        >
          <p className="mx-auto max-w-7xl text-center text-sm font-medium tracking-wide text-[#0B1F3A] sm:text-base dark:text-sky-200">
            <span
              className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#E8A317] align-middle"
              aria-hidden="true"
            />
            {TRUST_LINE}
          </p>
        </section>

        {/* Nadchodzące kursy */}
        <section className="relative overflow-x-hidden bg-[linear-gradient(180deg,#f4f7fb_0%,#ffffff_42%,#ffffff_100%)] py-16 sm:py-24 dark:bg-none dark:bg-slate-900">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(12,100,120,0.12),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(0,200,150,0.12),transparent_55%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 text-center">
            <motion.h2
              className="mb-10 text-3xl font-bold text-[#0B1F3A] sm:mb-12 sm:text-4xl dark:text-sky-300"
              {...fadeUp}
              transition={{ duration: 0.45 }}
            >
              Nadchodzące kursy i szkolenia
            </motion.h2>
            {!coursesReady ? (
              <div
                className="mx-auto grid max-w-xl grid-cols-1 gap-8 md:max-w-none md:grid-cols-2 lg:grid-cols-3"
                aria-busy="true"
                aria-label="Ładowanie nadchodzących kursów"
              >
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className="w-full overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-[#0B1F3A]/[0.03] text-left dark:border-slate-700 dark:bg-slate-800"
                  >
                    <div className="h-56 w-full animate-pulse bg-slate-200 dark:bg-slate-700 sm:h-64" />
                    <div className="grid grid-cols-2 gap-px bg-slate-200/80 p-px dark:bg-slate-700">
                      {[0, 1, 2, 3].map(cell => (
                        <div
                          key={cell}
                          className="space-y-2 bg-white p-4 dark:bg-slate-800"
                        >
                          <div className="h-2.5 w-12 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
                          <div className="h-4 w-20 animate-pulse rounded bg-slate-200/80 dark:bg-slate-700/80" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : futureCourses.length === 0 ? (
              <div className="mx-auto max-w-md">
                <Link
                  to="/kursy/"
                  className="inline-flex rounded-xl bg-gradient-to-r from-[#0077FF] to-[#00C6FF] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105"
                >
                  Zobacz wszystkie kursy
                </Link>
              </div>
            ) : (
              <div
                className={`grid gap-8 ${
                  futureCourses.length === 1
                    ? "mx-auto max-w-xl grid-cols-1"
                    : futureCourses.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {futureCourses.map((course, i) => {
                  const coursePath = `/kursy/${getYearFromDate(
                    course.start_date || course.date_label
                  )}/${slugify(course.title)}`
                  const courseNo =
                    course?.course_number != null
                      ? String(course.course_number).padStart(2, "0")
                      : "—"
                  const meta = [
                    {
                      label: "Numer",
                      value: course?.course_number ?? "Brak numeru",
                    },
                    {
                      label: "Data",
                      value: course?.date_label || "Data wkrótce",
                    },
                    {
                      label: "Język",
                      value: course?.language === "en" ? "EN" : "PL",
                    },
                    {
                      label: "Tryb",
                      value: course?.is_online ? "Online" : "Stacjonarny",
                    },
                  ]

                  return (
                    <motion.article
                      key={course.course_id}
                      className="group relative w-full overflow-hidden rounded-3xl border border-[#0B1F3A]/12 bg-[#0B1F3A] text-left shadow-[0_18px_50px_-28px_rgba(11,31,58,0.55)] transition-[border-color,box-shadow,transform] duration-500 dark:border-sky-500/20 dark:shadow-[0_18px_50px_-28px_rgba(0,0,0,0.65)] lg:hover:-translate-y-2 lg:hover:border-[#0C6478]/55 lg:hover:shadow-[0_28px_60px_-24px_rgba(12,100,120,0.55)]"
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                      <Link
                        to={coursePath}
                        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
                      >
                        <div className="relative h-56 overflow-hidden sm:h-64">
                          {course.image_url ? (
                            <img
                              src={cld(course.image_url, 800)}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-cover transition duration-700 ease-out will-change-transform group-hover:scale-[1.07]"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#0C6478] to-[#0077FF]">
                              <span className="text-6xl font-bold text-white/90">
                                {(course.title || "C").charAt(0)}
                              </span>
                            </div>
                          )}
                          <div
                            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,58,0.15)_0%,rgba(11,31,58,0.35)_38%,rgba(11,31,58,0.92)_100%)]"
                            aria-hidden="true"
                          />
                          <div
                            className="absolute inset-y-0 left-0 w-1 origin-top scale-y-75 bg-[#00C896] transition duration-500 group-hover:scale-y-100"
                            aria-hidden="true"
                          />
                          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
                            <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#00C896] backdrop-blur-sm">
                              CEEA
                            </span>
                            <span
                              className="select-none text-5xl font-black leading-none tracking-tighter text-white/15 transition duration-500 group-hover:text-white/25 sm:text-6xl"
                              aria-hidden="true"
                            >
                              {courseNo}
                            </span>
                          </div>
                          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                            <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                              {course.title}
                            </h3>
                          </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900">
                          <dl
                            className="grid grid-cols-2 divide-x divide-y divide-[#0B1F3A]/10 border-t border-[#0B1F3A]/10 dark:divide-slate-700 dark:border-slate-700"
                            aria-label="Szczegóły kursu"
                          >
                            {meta.map(item => (
                              <div
                                key={item.label}
                                className="px-4 py-3.5 sm:px-5 sm:py-4"
                              >
                                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0C6478] dark:text-teal-300">
                                  {item.label}
                                </dt>
                                <dd className="mt-1 text-sm font-semibold text-[#0B1F3A] dark:text-slate-100 sm:text-[15px]">
                                  {item.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                          <div className="flex items-center justify-between border-t border-[#0B1F3A]/10 px-4 py-3.5 sm:px-5 dark:border-slate-700">
                            <span className="text-sm font-semibold text-[#0C6478] dark:text-teal-300">
                              Szczegóły kursu
                            </span>
                            <span
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0C6478]/25 text-[#0C6478] transition duration-300 group-hover:translate-x-1 group-hover:border-[#0C6478] group-hover:bg-[#0C6478] group-hover:text-white dark:border-teal-400/40 dark:text-teal-300 dark:group-hover:bg-teal-400 dark:group-hover:text-slate-900"
                              aria-hidden="true"
                            >
                              →
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* Dlaczego CEEA — editorial + mini-proces */}
        <section className="bg-slate-50 py-16 sm:py-24 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <motion.h2
                className="text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-sky-300"
                {...fadeUp}
                transition={{ duration: 0.45 }}
              >
                Dlaczego warto wziąć udział w kursach CEEA?
              </motion.h2>
              <motion.p
                className="mt-4 text-slate-600 dark:text-slate-300"
                {...fadeUp}
                transition={{ duration: 0.45, delay: 0.05 }}
              >
                Jesteśmy pierwszym w Polsce ośrodkiem CEEA, który od 1995 roku
                wyszkolił dziesiątki polskich anestezjologów.
              </motion.p>
            </div>

            <div className="mt-14 space-y-14 lg:space-y-20">
              {WHY_ITEMS.map((item, i) => {
                const img = homeImages[item.key]
                const reverse = i % 2 === 1
                return (
                  <motion.article
                    key={item.title}
                    className={`flex flex-col items-center gap-8 lg:gap-12 ${
                      reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                    }`}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: 0.05 * i }}
                  >
                    <div className="w-full overflow-hidden rounded-2xl lg:w-1/2">
                      {img ? (
                        <GatsbyImage
                          image={img}
                          alt={item.title}
                          className="aspect-[16/10] w-full"
                          imgClassName="object-cover"
                        />
                      ) : (
                        <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#0B1F3A] to-[#00C896]" />
                      )}
                    </div>
                    <div className="w-full text-left lg:w-1/2">
                      <h3 className="text-xl font-semibold text-[#002C7C] sm:text-2xl dark:text-sky-400">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </div>

            {/* Kompaktowy proces 01–03 */}
            <ol className="mt-16 grid gap-6 border-t border-slate-200 pt-12 sm:grid-cols-3 dark:border-slate-700">
              {PROCESS_STEPS.map((step, i) => (
                <motion.li
                  key={step.n}
                  className="text-left"
                  {...fadeUp}
                  transition={{ duration: 0.4, delay: 0.08 * i }}
                >
                  <span className="text-sm font-bold tracking-widest text-[#0077FF] dark:text-sky-400">
                    {step.n}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.text}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Band aktualnego kursu — scalony CTA + info */}
        {coursesReady && currentCourse?.available && (
          <section className="relative overflow-hidden px-4 py-16 text-white sm:px-6 sm:py-20">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 12% 20%, rgba(232,163,23,0.22), transparent 40%), linear-gradient(125deg, #0B1F3A 0%, #0c6478 52%, #023e8a 100%)",
              }}
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#00C896]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#00C896]"
                  aria-hidden="true"
                />
                Dostępny
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Kurs już dostępny
              </h2>
              {currentCourse?.title && (
                <p className="mt-3 text-lg font-medium text-white/95">
                  {currentCourse.title}
                </p>
              )}
              {!!currentCourse?.info_description && (
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
                  {currentCourse.info_description}
                </p>
              )}
              {!currentCourse?.info_description && (
                <p className="mt-4 text-lg text-white/90">
                  Rejestracja otwarta! Zdobądź praktyczną wiedzę, doświadczenie i
                  certyfikat CEEA.
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to={websiteRegister}
                  className="inline-flex rounded-xl bg-gradient-to-r from-[#0077FF] to-[#00C6FF] px-8 py-3.5 font-semibold text-white shadow-lg transition hover:brightness-105"
                >
                  Zarejestruj się teraz
                </Link>
                {courseDetailsPath && (
                  <Link
                    to={courseDetailsPath}
                    className="inline-flex rounded-xl border border-white/50 bg-transparent px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
                  >
                    Szczegóły kursu
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        <Suspense fallback={null}>
          <SponsorsSection />
        </Suspense>

        {/* Mostek Książki + O nas */}
        <section className="bg-white py-16 sm:py-24 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <motion.h2
              className="text-center text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-sky-300"
              {...fadeUp}
              transition={{ duration: 0.45 }}
            >
              Dalej na stronie
            </motion.h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-stretch md:gap-14">
              <motion.div
                className="flex h-full flex-col text-left"
                {...fadeUp}
                transition={{ duration: 0.45, delay: 0.08 }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A317]">
                  Skrypty CEEA
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#002C7C] dark:text-sky-300">
                  Książki i materiały z kursów
                </h3>
                <p className="mt-4 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">
                  {booksCopy}
                </p>
                <div className="mt-auto pt-8">
                  <Link
                    to="/ksiazki/"
                    className="inline-flex min-h-[48px] min-w-[12.25rem] items-center justify-center rounded-xl bg-[#0B1F3A] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_24px_-16px_rgba(11,31,58,0.85)] transition hover:bg-[#002C7C] hover:shadow-[0_14px_28px_-14px_rgba(0,44,124,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
                  >
                    Przejdź do książek
                  </Link>
                </div>
              </motion.div>
              <motion.div
                className="flex h-full flex-col border-t border-slate-200 pt-10 text-left md:border-l md:border-t-0 md:pl-14 md:pt-0 dark:border-slate-700"
                {...fadeUp}
                transition={{ duration: 0.45, delay: 0.12 }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                  O nas
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#002C7C] dark:text-sky-300">
                  Historia ośrodka
                </h3>
                <p className="mt-4 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">
                  Ośrodek Poznański CEEA od 1995 roku organizuje kursy dla
                  lekarzy. Pierwszy ośrodek CEEA w Polsce — ciągłość kształcenia
                  ustawicznego.
                </p>
                <div className="mt-auto pt-8">
                  <Link
                    to="/o-nas/"
                    className="inline-flex min-h-[48px] min-w-[12.25rem] items-center justify-center rounded-xl bg-[#0B1F3A] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_24px_-16px_rgba(11,31,58,0.85)] transition hover:bg-[#002C7C] hover:shadow-[0_14px_28px_-14px_rgba(0,44,124,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
                  >
                    Historia ośrodka
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export const query = graphql`
  query HomePageImageQuery {
    allFile(filter: { relativeDirectory: { eq: "Home" } }) {
      edges {
        node {
          name
          childImageSharp {
            gatsbyImageData(width: 800, placeholder: BLURRED)
          }
        }
      }
    }
    defaultImage: file(relativePath: { eq: "onas3.jpg" }) {
      childImageSharp {
        gatsbyImageData(width: 800, placeholder: BLURRED)
      }
    }
  }
`

export const Head = ({ location }) => (
  <Seo
    title="CEEA Poznań – kursy anestezjologii od 1995"
    description="CEEA Poznań – pierwszy ośrodek CEEA w Polsce (od 1995). Kursy anestezjologii i medycyny okołooperacyjnej dla lekarzy specjalistów oraz rezydentów. Certyfikowane szkolenia CME."
    pathname={location?.pathname || "/"}
    absoluteTitle
    jsonLd={[
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://ceea.org.pl/#organization",
        name: "CEEA – Centrum Edukacji w Anestezjologii",
        alternateName: [
          "CEEA Poznań",
          "Regionalne Centrum CEEA w Poznaniu",
          "pierwszy ośrodek CEEA w Polsce",
        ],
        foundingDate: "1995",
        url: "https://ceea.org.pl/",
        logo: "https://ceea.org.pl/icons/icon-512x512.png",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Poznań",
          addressCountry: "PL",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://ceea.org.pl/#website",
        name: "CEEA Poznań",
        url: "https://ceea.org.pl/",
        inLanguage: "pl-PL",
        publisher: { "@id": "https://ceea.org.pl/#organization" },
      },
      {
        "@context": "https://schema.org",
        "@type": "Course",
        "@id": "https://ceea.org.pl/#ceea-courses",
        name: "Kursy anestezjologii CEEA Poznań",
        description:
          "Certyfikowane kursy anestezjologii i medycyny okołooperacyjnej Regionalnego Centrum CEEA w Poznaniu — pierwszy ośrodek CEEA w Polsce (od 1995).",
        url: "https://ceea.org.pl/kursy/",
        provider: { "@id": "https://ceea.org.pl/#organization" },
        inLanguage: "pl-PL",
      },
    ]}
  />
)

export default IndexPage
