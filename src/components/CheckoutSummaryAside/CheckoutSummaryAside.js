import React from "react"
import Button from "../Button/Button"

/** Shared shop widget shell — matches DeliveryInfo + confirmation cream cards. */
export const shopWidgetShell =
  "rounded-2xl border border-slate-200 shadow-sm dark:border-slate-700"
export const shopWidgetCream = "bg-[#F7F4EF] dark:bg-slate-900"
export const shopWidgetWhite = "bg-white dark:bg-slate-900"

export const SummaryRow = ({ label, children }) => (
  <div className="flex justify-between gap-4 border-b border-slate-200/80 py-2.5 text-slate-900 last:border-0 dark:border-slate-700 dark:text-slate-100">
    <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
    <span className="text-right text-sm font-semibold text-[#002C7C] dark:text-sky-200">
      {children || "—"}
    </span>
  </div>
)

/**
 * Sticky checkout “Podsumowanie” aside.
 * Props mirror the former inline aside on /koszyk/podsumowanie.
 */
const CheckoutSummaryAside = ({
  subtotal,
  deliveryCost,
  fee = 0,
  grandTotal,
  onBack,
  backLabel = "Wstecz do dostawy",
  className = "",
}) => (
  <aside
    className={`w-full ${shopWidgetShell} ${shopWidgetCream} p-5 sm:p-6 xl:sticky xl:top-24 xl:w-96 ${className}`}
  >
    <h2 className="pb-3 text-lg font-bold text-[#002C7C] dark:text-sky-300">
      Podsumowanie
    </h2>
    <SummaryRow label="Produkty">{Number(subtotal).toFixed(2)} zł</SummaryRow>
    <SummaryRow label="Dostawa">
      {Number(deliveryCost).toFixed(2)} zł
    </SummaryRow>
    {fee > 0 && (
      <SummaryRow label="Opłata obsługi płatności online">
        {Number(fee).toFixed(2)} zł
      </SummaryRow>
    )}
    <div className="mt-2 flex items-end justify-between border-t border-slate-300 pt-4 dark:border-slate-600">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        Razem
      </span>
      <span className="text-2xl font-black tracking-tight text-[#0C6478] dark:text-sky-300">
        {Number(grandTotal).toFixed(2)}
        <span className="ml-1 text-base font-extrabold text-[#002C7C] dark:text-sky-200">
          zł
        </span>
      </span>
    </div>
    {onBack ? (
      <Button variant="back" className="mt-6 w-full" onClick={onBack}>
        {backLabel}
      </Button>
    ) : null}
  </aside>
)

export default CheckoutSummaryAside
