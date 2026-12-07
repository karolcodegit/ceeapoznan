import React, { Fragment, useState } from "react"
import { Link } from "gatsby"
import { Squash as Hamburger } from "hamburger-react"
import { Dialog, Transition } from "@headlessui/react"
import {
  HomeIcon,
  InformationCircleIcon,
  AcademicCapIcon,
  BookOpenIcon,
  EnvelopeIcon,
  QuestionMarkCircleIcon,
  UserCircleIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid"
import Button from "../Button/Button"
import Logo from "../../assets/images/logo-header.png"
import { menuLinks } from "../Menu"
import { slugify } from "../../utils/slugify"
import { getYearFromDate } from "../../utils/getYearFromDate"
import { useHomeCourses } from "../../context/HomeCoursesContext"
import SeasonalLogoAccent from "../SeasonalTheme/SeasonalLogoAccent"

const linkIcons = {
  "Strona główna": HomeIcon,
  "O nas": InformationCircleIcon,
  Kursy: AcademicCapIcon,
  Książki: BookOpenIcon,
  Kontakt: EnvelopeIcon,
  FAQ: QuestionMarkCircleIcon,
  "Panel kursanta": UserCircleIcon,
}

const Header = () => {
  const { activeCourse, ready: coursesReady } = useHomeCourses()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleClick = () => {
    if (mobileMenuOpen) {
      setTimeout(() => setMobileMenuOpen(false), 100)
    } else {
      setMobileMenuOpen(true)
    }
  }

  const courseDetailsPath = activeCourse
    ? `/kursy/${getYearFromDate(activeCourse.start_date || activeCourse.date_label)}/${slugify(activeCourse.title)}/szczegoly`
    : "#"

  const courseRegistrationPath = activeCourse
    ? `/kursy/${getYearFromDate(activeCourse.start_date || activeCourse.date_label)}/${slugify(activeCourse.title)}/rejestracja`
    : "#"

  const showCourseCta = coursesReady && !!activeCourse
  const showCourseCtaSkeleton = !coursesReady

  const allMenuLinks = [
    ...menuLinks,
    { title: "Panel kursanta", to: "https://panel.ceea.org.pl" },
  ]

  return (
    <header className="relative bg-gradient-to-r from-[#0a5566] via-[#127a86] to-[#1a6f88] h-28 shadow-sm shadow-slate-900/10 dark:bg-gradient-to-r dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 dark:shadow-slate-800/60 transition-colors duration-500 z-50">
      <div className="seasonal-header-accent" aria-hidden="true" />
      {/* =========================================================
          TRAPEZ — osobny, wyższy div (h-36) z wyśrodkowanym logo
          Wystaje w dół poza prostokąt (h-28)
          ========================================================= */}
      <div
        className="absolute max-lg:hidden top-0 left-0 h-36 w-[400px] xl:w-[460px] 2xl:w-[520px] bg-gradient-to-br from-[#152a45] via-[#1e4a72] to-[#2a628f] dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 flex items-center justify-center z-90"
        style={{ clipPath: "polygon(0 0, 80% 0, 100% 100%, 0% 100%)" }}
      >
        <Link to="/" className="relative flex items-center p-1.5">
          <span className="sr-only">CEEA - Ośrodek Poznański</span>
          <span className="relative inline-flex">
            <img
              className="w-auto h-8 xl:h-9 2xl:h-10 mr-10 object-contain"
              src={Logo}
              alt="Logo CEEA"
            />
            <SeasonalLogoAccent size="md" />
          </span>
        </Link>
      </div>

      <nav className="h-full w-full relative" aria-label="Global">
        {/* =========================================================
            DESKTOP (lg+) — tylko menu i CTA po prawej stronie
            ========================================================= */}
        <div className="hidden lg:flex h-full w-full items-center z-50">
          {/* Pusta kolumna o szerokości trapezu — zachowuje prawidłowy flow */}
          <div className="flex-shrink-0 w-[400px] xl:w-[460px] 2xl:w-[520px]" />

          {/* Prawa część: menu rozciągnięte na 100% + opcjonalny CTA */}
          <div className="flex-1 flex items-center h-full">
            {/* Menu — flex-1 + justify-between = linki rozjeżdżają się na całą szerokość */}
            <div className="flex-1 flex items-center justify-between h-full text-white px-6 xl:px-10 2xl:px-14">
              {menuLinks.map(link => (
                <Link
                  key={link.title}
                  to={link.to}
                  partiallyActive={link.to !== "/"}
                  activeClassName="font-bold before:!opacity-100"
                  className='h-full relative whitespace-nowrap flex-1 text-center px-1 xl:px-3 2xl:px-4 flex items-center font-semibold text-sm xl:text-base 2xl:text-lg justify-center
                    before:absolute before:content-[""] before:left-0 before:right-0 before:top-[calc(50%+1.25em)] before:h-2.5 before:bottom-auto
                    before:bg-gradient-to-r before:from-vividTurquoise before:to-deepTurquoise
                    before:opacity-0 2xl:before:skew-x-40 xl:before:skew-x-30 md:before:skew-x-20 before:transition-all before:duration-300
                    hover:before:opacity-100 aria-[current=page]:before:opacity-100 before:-z-10
                    hover:text-white hover:scale-[1.05] transition duration-300 ease-in-out
                    dark:before:from-[#3fa7d6] dark:before:to-[#257ca3]'
                >
                  {link.title}
                </Link>
              ))}
            </div>

            {/* CTA — skeleton póki dane kursu niepewne (bez flasha available) */}
            {showCourseCtaSkeleton && (
              <div
                className="flex-shrink-0 px-6 xl:px-8 h-full 2xl:flex hidden items-center border-l border-white/10 dark:border-slate-700/50"
                aria-hidden="true"
              >
                <div className="h-11 w-44 animate-pulse rounded-lg bg-white/20" />
              </div>
            )}
            {showCourseCta && (
              <div className="flex-shrink-0 px-6 xl:px-8 h-full 2xl:flex hidden items-center border-l border-white/10 dark:border-slate-700/50">
                <Button
                  margines="mt-0"
                  variant="submit"
                  href={courseDetailsPath}
                >
                  Informacje o kursie
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* =========================================================
            MOBILE (< lg) — BEZ ZMIAN
            ========================================================= */}
        <div className="lg:hidden flex justify-between h-full items-center px-6 sm:px-8 xl:px-10 max-lg:py-9">
          <div className="z-50">
            <Link to="/" className="-m-1.5 p-1.5 relative flex">
              <span className="sr-only">CEEA - Ośrodek Poznański</span>
              <span className="relative inline-flex">
                <img
                  className="w-auto h-8 max-sm:h-7 object-contain"
                  src={Logo}
                  alt="Logo CEEA"
                />
                <SeasonalLogoAccent size="sm" />
              </span>
            </Link>
          </div>

          <div>
            <button
              aria-label="Open menu"
              type="button"
              className="rounded-md py-2.5 text-gray-50"
              onClick={handleClick}
            >
              <span className="sr-only">Open main menu</span>
              <Hamburger
                size={26}
                toggled={mobileMenuOpen}
                toggle={setMobileMenuOpen}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* =========================================================
          MOBILE MENU — Transition (opacity + slide); Escape/focus via Dialog
          ========================================================= */}
      <Transition show={mobileMenuOpen} as={Fragment}>
        <Dialog
          as="div"
          className="lg:hidden relative z-50"
          onClose={setMobileMenuOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200 motion-reduce:duration-0"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150 motion-reduce:duration-0"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-slate-950/45" aria-hidden="true" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="transform transition ease-out duration-300 motion-reduce:duration-0"
            enterFrom="translate-x-full opacity-0"
            enterTo="translate-x-0 opacity-100"
            leave="transform transition ease-in duration-200 motion-reduce:duration-0"
            leaveFrom="translate-x-0 opacity-100"
            leaveTo="translate-x-full opacity-0"
          >
            <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-gradient-to-b from-cyan-600 via-cyan-700 to-blue-900 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 text-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 flex-shrink-0">
                <img
                  className="h-8 w-auto"
                  src={Logo}
                  alt="CEEA"
                />
                <button
                  aria-label="Zamknij menu"
                  type="button"
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6">
                <div className="space-y-1">
                  {allMenuLinks.map(link => {
                    const Icon = linkIcons[link.title] || InformationCircleIcon
                    const isStudentPanel = link.title === "Panel kursanta"

                    return (
                      <Link
                        key={link.title}
                        to={link.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-4 px-4 py-4 rounded-xl text-base font-medium transition-all duration-200 ${
                          isStudentPanel
                            ? "bg-amber-500/15 text-amber-300 border border-amber-500/20 hover:bg-amber-500/25"
                            : "text-white/90 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <div
                          className={`p-2 rounded-lg ${
                            isStudentPanel ? "bg-amber-500/20" : "bg-white/10"
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              isStudentPanel ? "text-amber-400" : "text-cyan-300"
                            }`}
                          />
                        </div>
                        <span>{link.title}</span>
                        {isStudentPanel && (
                          <ArrowRightIcon className="w-4 h-4 ml-auto text-amber-400" />
                        )}
                      </Link>
                    )
                  })}
                </div>

                {showCourseCta && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <Link
                      to={courseDetailsPath}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-4 px-4 py-4 rounded-xl text-base font-medium text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200"
                    >
                      <div className="p-2 rounded-lg bg-white/10">
                        <InformationCircleIcon className="w-5 h-5 text-cyan-300" />
                      </div>
                      <span>Informacje o kursie</span>
                    </Link>
                  </div>
                )}
              </div>

              {showCourseCta && (
                <div className="flex-shrink-0 p-6 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
                  <Link
                    to={courseRegistrationPath}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-bold text-base shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    <AcademicCapIcon className="w-5 h-5" />
                    Zapisz się na kurs
                  </Link>
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </header>
  )
}

export default Header
