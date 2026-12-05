import React from "react"
import { useLocation } from "@reach/router"
import Button from "../Button/Button"
import { slugify } from "../../utils/slugify"
import { getYearFromDate } from "../../utils/getYearFromDate"
import { formatMoney } from "../../utils/payment"

const SideInfoPanel = ({
  points,
  money,
  available,
  nameCourse,
  date,
  paymentFee = 0,
  basePath = "/kursy",
}) => {
  const location = useLocation()
  const rejestraction = location.pathname.includes("/rejestracja")
  return (
    <div
      className={`xl:sticky xl:top-20 xl:right-0 xl:max-h-[calc(100vh-15vh)] overflow-y-auto
        mt-10 md:mt-0
        bg-white dark:bg-gradient-to-b dark:from-slate-800 dark:to-slate-700
        dark:text-gray-100 rounded-2xl shadow-xl
        flex flex-col self-start w-full md:w-auto max-w-sm md:max-w-full mx-auto overflow-hidden
        transition-all duration-300`}
    >
      {/* Sekcja cena */}
      <div
        className="px-4 py-5 md:px-6 md:py-8 md:text-center
  bg-white dark:bg-gradient-to-b dark:from-slate-700 dark:to-slate-800
  border-b border-gray-200 dark:border-slate-600"
      >
        <span className="block font-bold text-base text-gray-800 dark:text-gray-300 md:text-lg">
          {paymentFee > 0 ? "Do zapłaty:" : "Cena kursu:"}
        </span>
        <span className="mt-1 block font-bold text-2xl text-darkBlueGreen dark:text-[#7fa8db] md:text-3xl">
          {money ? `${formatMoney(money)} zł` : "Nieznana"}
        </span>

        {paymentFee > 0 && money > 0 && (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            w tym + {formatMoney(paymentFee)} zł opłata rejestracyjna
          </p>
        )}
      </div>

      {/* Sekcja punkty edukacyjne */}
      <div
        className="border-t border-gray-200 px-4 py-5 md:px-6 md:py-6 md:text-center dark:border-slate-700
  bg-white dark:bg-slate-800/60 transition-colors duration-300"
      >
        <span className="block font-bold text-base text-gray-600 dark:text-gray-300 md:text-lg">
          Punkty edukacyjne:
        </span>
        <span className="mt-1 block font-bold text-2xl text-darkBlueGreen dark:text-[#9fbde7] md:text-3xl">
          {points ? `${points}` : "Nieznane"}
        </span>
      </div>

      {/* Sekcja status zapisów — null/undefined = loading (nigdy czerwone „niedostępne”) */}
      <div
        className="border-t border-gray-200 p-4 md:p-6 dark:border-slate-700
        flex flex-col items-center justify-center
        bg-white dark:bg-slate-800/50 transition-colors duration-300"
      >
        {available == null ? (
          <span
            className="font-bold text-center text-lg px-3 py-2 md:text-xl md:px-4 rounded-lg bg-slate-200 text-slate-600 dark:bg-slate-600 dark:text-slate-200 animate-pulse"
            aria-busy="true"
            aria-label="Ładowanie statusu zapisów"
          >
            Ładowanie statusu…
          </span>
        ) : (
          <span
            className={`font-bold text-center text-lg px-3 py-2 md:text-xl md:px-4 rounded-lg shadow-md transition-all duration-300 transform ${
              available
                ? "bg-green-500 text-white dark:bg-green-700 dark:shadow-green-900/50 animate-pulse"
                : "bg-red-500 text-white dark:bg-red-700 dark:shadow-red-900/50"
            }`}
          >
            Zapisy {available ? "dostępne" : "niedostępne"}
          </span>
        )}

        {available === true && !rejestraction && (
          <Button
            href={`${basePath}/${getYearFromDate(date)}/${slugify(
              nameCourse
            )}/rejestracja`}
            className="w-full px-4 text-center md:w-auto md:px-8"
            variant="default"
            padding="py-3 md:py-4"
            margines="mt-3 md:mt-4"
          >
            Zapisz się na kurs
          </Button>
        )}
      </div>
    </div>
  )
}

export default SideInfoPanel
