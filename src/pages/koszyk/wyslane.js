import React, { useEffect, useState } from "react"
import { Link } from "gatsby"
import { useSelector } from "react-redux"
import { motion, useReducedMotion } from "framer-motion"
import PageHeroV2 from "../../components/PageHeroV2/PageHeroV2"
import Seo from "../../components/seo"
import {
  fadeUpSoft,
  staggerContainer,
  withReducedMotion,
  EASE_OUT,
} from "../../utils/motionVariants"

const API = process.env.GATSBY_REGISTER_ENDPOINT

const Row = ({ label, children }) => (
  <div className="flex justify-between gap-4 border-b border-slate-100 py-2.5 text-slate-900 last:border-0 dark:border-slate-700 dark:text-slate-100">
    <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
    <span className="text-right text-sm font-semibold text-[#002C7C] dark:text-sky-200">
      {children || "—"}
    </span>
  </div>
)

const SuccessCheck = ({ reduceMotion }) => {
  const circle = reduceMotion
    ? { initial: false, animate: { scale: 1, opacity: 1 } }
    : {
        initial: { scale: 0.6, opacity: 0 },
        animate: {
          scale: 1,
          opacity: 1,
          transition: { duration: 0.45, ease: EASE_OUT },
        },
      }

  const check = reduceMotion
    ? { initial: false, animate: { pathLength: 1, opacity: 1 } }
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: {
          pathLength: 1,
          opacity: 1,
          transition: { duration: 0.5, delay: 0.2, ease: EASE_OUT },
        },
      }

  return (
    <motion.div
      className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 shadow-sm dark:bg-emerald-500/15"
      {...circle}
    >
      <svg
        className="h-10 w-10 text-emerald-600 dark:text-emerald-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <motion.path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12.75l6 6 9-13.5"
          {...check}
        />
      </svg>
    </motion.div>
  )
}

const Wyslane2 = ({ location }) => {
  const params = new URLSearchParams(location?.search || "")
  const method = params.get("metoda")
  const orderFromUrl = params.get("zamowienie")
  const lastOrder = useSelector(state => state.checkout?.lastOrder)
  const order = orderFromUrl || lastOrder?.number || ""
  const isOnline = method === "tpay" || lastOrder?.method === "tpay"
  const email = lastOrder?.email || ""
  const reduceMotion = useReducedMotion()
  const body = withReducedMotion(fadeUpSoft, reduceMotion)
  const list = withReducedMotion(staggerContainer, reduceMotion)

  const [company, setCompany] = useState(null)

  useEffect(() => {
    if (isOnline || !API) return undefined
    let cancelled = false
    fetch(`${API}/company`)
      .then(r => {
        if (!r.ok) throw new Error("company")
        return r.json()
      })
      .then(({ company: data }) => {
        if (!cancelled) setCompany(data)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [isOnline])

  const bankAccount = company?.bank_account || company?.bankAccount || ""
  const bankName =
    company?.bank_account_name ||
    company?.bankAccountName ||
    company?.name_company ||
    company?.nameCompany ||
    ""

  const nextSteps = isOnline
    ? [
        "Potwierdzenie płatności i zamówienia wysłaliśmy e-mailem — sprawdź także folder spam.",
        "Przygotujemy paczkę i przekażemy ją do InPost.",
        "Numer przesyłki otrzymasz mailem, gdy zamówienie wyjdzie z magazynu.",
      ]
    : [
        "Dane do przelewu wysłaliśmy e-mailem — sprawdź także folder spam.",
        "W tytule przelewu wpisz numer zamówienia z karty powyżej.",
        "Wysyłkę rozpoczynamy po zaksięgowaniu wpłaty.",
      ]

  return (
    <div className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-gray-100">
      <PageHeroV2
        title={isOnline ? "Płatność potwierdzona" : "Dziękujemy"}
        subtitle={isOnline ? "Płatność online" : "Zamówienie książek"}
        description={
          isOnline
            ? "Twoja płatność została zaksięgowana. Potwierdzenie wysyłki otrzymasz mailem."
            : "Dane do przelewu wysłaliśmy e-mailem — sprawdź także folder spam."
        }
        crumbs={[
          { label: "Strona główna", to: "/" },
          { label: "Koszyk", to: "/koszyk/" },
          { label: "Potwierdzenie" },
        ]}
      />

      <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <motion.div
          className="space-y-6"
          initial="hidden"
          animate="visible"
          variants={list}
        >
          <motion.div
            variants={body}
            className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8"
          >
            <SuccessCheck reduceMotion={reduceMotion} />
            <h2 className="mt-5 text-xl font-bold text-[#002C7C] dark:text-sky-300 sm:text-2xl">
              {isOnline ? "Zamówienie opłacone" : "Zamówienie przyjęte"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {email
                ? `Potwierdzenie wysłaliśmy na ${email}.`
                : "Potwierdzenie zamówienia wysłaliśmy e-mailem."}{" "}
              Jeśli nie widzisz wiadomości, sprawdź folder spam.
            </p>
          </motion.div>

          {order ? (
            <motion.aside
              variants={body}
              className="rounded-3xl border border-slate-200 bg-[#F7F4EF] p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Numer zamówienia
              </p>
              <p className="mt-2 break-all font-mono text-lg font-bold tracking-wide text-[#002C7C] dark:text-sky-200 sm:text-xl">
                {order}
              </p>
              <div className="mt-4 space-y-0">
                <Row label="Status">
                  {isOnline ? "Opłacone online" : "Oczekuje na przelew"}
                </Row>
                <Row label="Płatność">
                  {isOnline ? "Tpay (BLIK / karta / przelew)" : "Przelew tradycyjny"}
                </Row>
              </div>
            </motion.aside>
          ) : null}

          <motion.div
            variants={body}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7"
          >
            <h3 className="text-lg font-bold text-[#002C7C] dark:text-sky-300">
              Co dalej?
            </h3>
            <ol className="mt-4 space-y-3">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0C6478]/12 text-xs font-bold text-[#0C6478] dark:bg-sky-500/15 dark:text-sky-300">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          {!isOnline && bankAccount ? (
            <motion.div
              variants={body}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7"
            >
              <h3 className="text-lg font-bold text-[#002C7C] dark:text-sky-300">
                Dane do przelewu
              </h3>
              {bankName ? (
                <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {bankName}
                </p>
              ) : null}
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-600 dark:bg-slate-800/60">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Numer konta
                </p>
                <p className="mt-1 break-all font-mono text-base font-semibold text-[#0C6478] dark:text-sky-300">
                  {bankAccount}
                </p>
              </div>
              {order ? (
                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  W tytule przelewu wpisz:{" "}
                  <span className="font-semibold text-[#002C7C] dark:text-sky-200">
                    {order}
                  </span>
                </p>
              ) : null}
            </motion.div>
          ) : null}

          <motion.div
            variants={body}
            className="flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <Link
              to="/ksiazki/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#002C7C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0C6478] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
            >
              Wróć do książek
            </Link>
            <Link
              to="/kursy/"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#002C7C] transition hover:border-[#0C6478]/40 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C6478] dark:border-slate-600 dark:bg-slate-900 dark:text-sky-200 dark:hover:bg-slate-800"
            >
              Zobacz kursy
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-transparent px-6 py-3 text-sm font-semibold text-slate-600 transition hover:text-[#0C6478] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C6478] dark:text-slate-300"
            >
              Strona główna
            </Link>
          </motion.div>

          <motion.p
            variants={body}
            className="text-center text-xs text-slate-400 dark:text-slate-500"
          >
            Pytania?{" "}
            <a
              href="mailto:sekretariat@ceea.org.pl"
              className="font-medium text-[#0C6478] underline-offset-2 hover:underline dark:text-sky-400"
            >
              sekretariat@ceea.org.pl
            </a>
          </motion.p>
        </motion.div>
      </section>
    </div>
  )
}

export const Head = ({ location }) => (
  <Seo
    title="Zamówienie wysłane"
    description="Potwierdzenie zamówienia książek CEEA Poznań."
    pathname={location?.pathname || "/koszyk/wyslane/"}
    robots="noindex,nofollow"
  />
)
export default Wyslane2
