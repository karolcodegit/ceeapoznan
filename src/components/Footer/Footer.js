import React, { useState, useEffect } from "react"
import { Link, navigate } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"
import scrollTo from "gatsby-plugin-smoothscroll"
import { FaFacebookF, FaYoutube } from "react-icons/fa"
import {
  MapPinIcon,
  EnvelopeIcon,
  BuildingLibraryIcon,
  AcademicCapIcon,
  UserCircleIcon,
} from "@heroicons/react/24/solid"
import Logo from "../../assets/images/logo-header-color.png"
import { menuLinks, przydatneLinki } from "../Menu"
import CopyToClipboardWithNotification from "../CopyToClipboardWithNotification/CopyToClipboardWithNotification"
import { slugify } from "../../utils/slugify"
import { getYearFromDate } from "../../utils/getYearFromDate"
import { SeasonalFooterOrnaments } from "../SeasonalTheme/SeasonalOverlays"
import SeasonalLogoAccent from "../SeasonalTheme/SeasonalLogoAccent"

// --- API ---

const API_URL = process.env.GATSBY_REGISTER_ENDPOINT

const Footer = () => {
  // Dane firmy z /company, aktywny kurs z /courses — projekt jest już w 100%
  // bez DatoCMS (GraphQL tylko do site w seo.js / siteMetadata).
  const [company, setCompany] = useState(null)
  const [activeCourse, setActiveCourse] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/company`)
      .then(r => {
        if (!r.ok) throw new Error("company")
        return r.json()
      })
      .then(({ company }) => {
        if (!cancelled) setCompany(company)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  // Aktywny kurs do linku „Zapis na kurs" — normalizacja pól z Supabase/API
  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/courses`)
      .then(r => {
        if (!r.ok) throw new Error("courses")
        return r.json()
      })
      .then(({ courses }) => {
        if (cancelled) return
        const arr = Array.isArray(courses) ? courses : []
        // jak w index.js: aktywny kurs = available, fallback: pierwszy z listy
        const c = arr.find(x => x.available === true) || arr[0] || null
        if (c) {
          setActiveCourse({
            nameCourse: c.title || "",
            date: c.start_date || c.date_label || null,
          })
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const handleClick = (to, event) => {
    event.preventDefault()
    navigate(to)
    setTimeout(() => {
      scrollTo("#top")
    }, 100)
  }

  const footerMenuLinks = [...menuLinks]

  return (
    <footer className="relative bg-gradient-to-br from-[#152a45] via-[#1a4d6e] to-[#0a5566] dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 text-gray-100 overflow-hidden transition-colors duration-500">
      <SeasonalFooterOrnaments />
      {/* Soft depth — jak header, bez płaskiej plamy */}
      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#2a628f]/25 blur-3xl dark:bg-sky-900/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-[#127a86]/20 blur-3xl dark:bg-teal-900/15"
        aria-hidden="true"
      />

      {/* Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          className="relative block w-full h-[40px] sm:h-[60px] md:h-[80px] lg:h-[100px]"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="footerWaveLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="100%" stopColor="#fff" />
            </linearGradient>
            <linearGradient id="footerWaveDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="100%" stopColor="#fff" />
            </linearGradient>
          </defs>
          <path
            d="M0,224L60,197.3C120,171,240,117,360,122.7C480,128,600,192,720,208C840,224,960,192,1080,197.3C1200,203,1320,245,1380,266.7L1440,288V320H0Z"
            fill="url(#footerWaveLight)"
            className="dark:fill-[url(#footerWaveDark)]"
          />
        </svg>
      </div>

      <div className="relative pt-20 sm:pt-24 md:pt-32 lg:pt-40 pb-8 border-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Grid: 1 col → 2 cols → 12 cols */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-8">

            {/* Brand */}
            <div className="lg:col-span-4 lg:pr-10 border-b border-white/15 pb-8 mb-8 lg:border-0 lg:pb-0 lg:mb-0">
              <Link to="/" className="inline-flex items-center gap-3 mb-5">
                <span className="relative inline-flex">
                  <img
                    className="h-9 w-auto object-contain"
                    src={Logo}
                    alt="CEEA - Ośrodek Poznański"
                  />
                  <SeasonalLogoAccent size="md" />
                </span>
              </Link>
              <p className="text-slate-100/90 text-sm leading-relaxed mb-6">
                {company?.description}
              </p>

              <div className="flex items-center gap-3">
                {company?.facebook && (
                  <a
                    href={`https://www.facebook.com/${company.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#1877F2] hover:scale-110 transition-all duration-300"
                  >
                    <FaFacebookF className="w-4 h-4" />
                  </a>
                )}
                {company?.youtube && (
                  <a
                    href={company.youtube.startsWith("http") ? company.youtube : `https://www.youtube.com/${company.youtube}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] hover:scale-110 transition-all duration-300"
                  >
                    <FaYoutube className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Menu */}
            <div className="lg:col-span-2 border-b border-white/15 pb-8 mb-8 lg:border-0 lg:pb-0 lg:mb-0">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7DD3FC] mb-5">
                Menu
              </h3>
              <ul className="space-y-3">
                {footerMenuLinks.map(link => (
                  <li key={link.title}>
                    <Link
                      to={link.to}
                      onClick={e => handleClick(link.to, e)}
                      className="block text-sm text-slate-100/90 hover:text-white transition-colors duration-200 py-0.5"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Przydatne linki */}
            <div className="lg:col-span-3 border-b border-white/15 pb-8 mb-8 lg:border-0 lg:pb-0 lg:mb-0">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7DD3FC] mb-5">
                Przydatne linki
              </h3>
              <ul className="space-y-3">
                {przydatneLinki.map(link => {
                  const isStudent = link.title === "Panel kursanta"
                  return (
                    <li key={link.title}>
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => handleClick(link.to, e)}
                        className={`inline-flex items-center gap-2 text-sm transition-colors duration-200 py-0.5 ${
                          isStudent
                            ? "text-amber-200 hover:text-amber-100 font-medium"
                            : "text-slate-100/90 hover:text-white"
                        }`}
                      >
                        {isStudent && (
                          <UserCircleIcon className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        )}
                        <span>{link.title}</span>
                      </a>
                    </li>
                  )
                })}
                {activeCourse?.nameCourse && activeCourse?.date && (
                  <li className="pt-1">
                    <Link
                      to={`/kursy/${getYearFromDate(
                        activeCourse.date
                      )}/${slugify(activeCourse.nameCourse)}/rejestracja`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100 transition-colors py-0.5"
                    >
                      <AcademicCapIcon className="w-4 h-4 flex-shrink-0" />
                      <span>Zapis na kurs</span>
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Kontakt */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7DD3FC] mb-5">
                Kontakt
              </h3>
              <div className="space-y-4 text-sm text-slate-100/90">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-[#7DD3FC] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white text-sm leading-tight">
                      {company?.nameCompany || company?.name_company}
                    </p>
                    <p className="text-sm mt-1 text-slate-100/90">
                      {company?.street} {company?.number_home || company?.numberHome}
                    </p>
                    <p className="text-sm text-slate-100/90">
                      {company?.zip_code || company?.zipCode} {company?.city}
                    </p>
                  </div>
                </div>

                {company?.email && (
                  <div className="flex items-center gap-3">
                    <EnvelopeIcon className="w-5 h-5 text-[#7DD3FC] flex-shrink-0" />
                    <a
                      href={`mailto:${company.email}`}
                      className="text-slate-100/90 hover:text-white transition-colors text-sm"
                    >
                      {company.email}
                    </a>
                  </div>
                )}

                <div className="flex items-start gap-3 pt-1">
                  <BuildingLibraryIcon className="w-5 h-5 text-[#7DD3FC] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] text-slate-200/80 mb-1 uppercase tracking-wide">
                      {company?.bank_account_name || company?.bankAccountName}
                    </p>
                    <CopyToClipboardWithNotification text={company?.bank_account || company?.bankAccount}>
                      <span className="inline-block font-mono text-xs text-white bg-white/10 px-3 py-2 rounded-lg cursor-pointer hover:bg-white/15 transition-colors border border-white/15">
                        {company?.bank_account || company?.bankAccount}
                      </span>
                    </CopyToClipboardWithNotification>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-6 border-t border-white/15">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row flex-wrap items-center sm:items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-slate-200/85">
                <span>
                  © 2023 – {new Date().getFullYear()}{" "}
                  <span className="font-semibold tracking-wide" aria-label="CEEA">
                    <span className="text-[#7DD3FC]">C</span>
                    <span className="text-[#38BDF8]">E</span>
                    <span className="text-[#2DD4BF]">E</span>
                    <span className="text-[#FACC86]">A</span>
                  </span>
                  . Wszelkie prawa zastrzeżone.
                </span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="flex gap-5">
                  <Link to="/sitemap-index.xml" className="text-slate-100/90 hover:text-white transition-colors">
                    Sitemap
                  </Link>
                  <span className="hidden sm:inline text-white/30">|</span>
                  <Link to="/polityka-prywatnosci" className="text-slate-100/90 hover:text-white transition-colors">
                    Polityka prywatności
                  </Link>
                  <span className="hidden sm:inline text-white/30">|</span>
                  <Link to="/regulamin" className="text-slate-100/90 hover:text-white transition-colors">
                    Regulamin
                  </Link>
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-200/85">
                <span className="whitespace-nowrap">Projekt i wykonanie:</span>
                <a
                  href="https://karolznojkiewicz.pl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-100 opacity-80 transition-opacity"
                >
                  <StaticImage
                    alt="Karol Znojkiewicz"
                    width={30}
                    className="brightness-0 invert"
                    src="../../assets/images/LogoKarolZnojkiewicz.svg"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer