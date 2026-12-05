import React, { useEffect } from "react"
import { navigate } from "gatsby"
import { useDispatch, useSelector } from "react-redux"
import CheckoutShellV2 from "../../components/CheckoutShellV2/CheckoutShellV2"
import Form from "../../components/Form/Form"
import Button from "../../components/Button/Button"
import PaymentMethodSelector from "../../components/PaymentMethodSelector/PaymentMethodSelector"
import CheckoutSummaryAside, {
  SummaryRow,
  shopWidgetShell,
  shopWidgetWhite,
} from "../../components/CheckoutSummaryAside/CheckoutSummaryAside"
import { updateField } from "../../store/checkout/checkoutSlice"
import {
  selectItems,
  selectSubtotal,
  selectDeliveryCost,
  selectCustomer,
  selectPaymentFee,
  selectDelivery,
  selectPaymentMethod,
  selectGrandTotal,
} from "../../store/checkout/selectors"
import { handleOrderSubmit } from "../../utils/handleOrderSubmit"
import BookCover from "../../components/Book/BookCover"
import Seo from "../../components/seo"

const TPAY_ENABLED = process.env.GATSBY_TPAY_ENABLED === "true"

const Podsumowanie2 = () => {
  const dispatch = useDispatch()
  const items = useSelector(selectItems)
  const customer = useSelector(selectCustomer)
  const delivery = useSelector(selectDelivery)
  const paymentMethod = useSelector(selectPaymentMethod)
  const subtotal = useSelector(selectSubtotal)
  const deliveryCost = useSelector(selectDeliveryCost)
  const fee = useSelector(selectPaymentFee)
  const grandTotal = useSelector(selectGrandTotal)

  useEffect(() => {
    dispatch(
      updateField({
        field: "token",
        value: Math.random().toString(36).substring(2),
      })
    )
  }, [dispatch])

  useEffect(() => {
    if (!TPAY_ENABLED && paymentMethod === "tpay") {
      dispatch(updateField({ field: "paymentMethod", value: "transfer" }))
    }
  }, [paymentMethod, dispatch])

  if (typeof window !== "undefined" && items.length === 0) {
    return (
      <CheckoutShellV2
        title="Podsumowanie"
        subtitle="Koszyk pusty"
        description="Dodaj książki, aby złożyć zamówienie."
        currentStep="podsumowanie"
      >
        <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-slate-700 dark:text-slate-300">Koszyk jest pusty.</p>
          <Button
            variant="next"
            className="mt-6"
            onClick={() => navigate("/ksiazki")}
          >
            Przeglądaj książki
          </Button>
        </div>
      </CheckoutShellV2>
    )
  }

  const handleSubmitOverride = async e => {
    e.preventDefault()
    await handleOrderSubmit({ successPath: "/koszyk/wyslane" })
  }

  return (
    <CheckoutShellV2
      title="Podsumowanie"
      subtitle="Krok 4 z 4"
      description="Sprawdź zamówienie i wybierz metodę płatności."
      currentStep="podsumowanie"
    >
      <div className="flex flex-col items-start gap-8 xl:flex-row">
        <div className="w-full flex-1">
          <Form
            formSliceKey="checkout"
            submitButtonText={
              TPAY_ENABLED && paymentMethod === "tpay"
                ? "Opłać i złóż zamówienie"
                : "Złóż zamówienie"
            }
            paymentMethods
            variant="submit"
            notificationMessage="Zamówienie złożone!"
            requiredFields={["paymentMethod"]}
            onSubmitOverride={handleSubmitOverride}
            addToButton="float-right"
          >
            <section className={`${shopWidgetShell} ${shopWidgetWhite} p-6`}>
              <h2 className="pb-4 text-lg font-bold text-[#002C7C] dark:text-sky-300">
                Produkty
              </h2>
              {items.map(i => (
                <div
                  key={i.productId}
                  className="flex gap-4 border-b border-slate-100 py-3 last:border-0 dark:border-slate-700"
                >
                  {i.image && (
                    <BookCover
                      src={i.image}
                      alt={i.title}
                      className="h-18 w-12 shrink-0 rounded-md object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="leading-snug font-medium text-slate-900 dark:text-slate-100">
                      {i.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Ilość: {i.quantity}
                    </p>
                  </div>
                  <p className="whitespace-nowrap font-semibold text-slate-900 dark:text-slate-100">
                    {(i.price * i.quantity).toFixed(2)} zł
                  </p>
                </div>
              ))}
            </section>

            <section className={`mt-6 ${shopWidgetShell} ${shopWidgetWhite} p-6`}>
              <h2 className="pb-2 text-lg font-bold text-[#002C7C] dark:text-sky-300">
                Dane i dostawa
              </h2>
              <SummaryRow label="Imię i nazwisko">
                {customer.firstName} {customer.lastName}
              </SummaryRow>
              <SummaryRow label="Email">{customer.email}</SummaryRow>
              <SummaryRow label="Telefon">{customer.phone}</SummaryRow>
              <SummaryRow label="Dostawa">
                {delivery.method === "paczkomat"
                  ? "Paczkomat InPost"
                  : "Kurier InPost"}
              </SummaryRow>
              {delivery.method === "paczkomat" && delivery.locker && (
                <>
                  <SummaryRow label="Paczkomat">
                    {delivery.locker.name} ({delivery.locker.code})
                  </SummaryRow>
                  <SummaryRow label="Adres paczkomatu">
                    {delivery.locker.address?.street}{" "}
                    {delivery.locker.address?.building_number},{" "}
                    {delivery.locker.address?.post_code}{" "}
                    {delivery.locker.address?.city}
                  </SummaryRow>
                </>
              )}
              {delivery.method === "courier" && (
                <SummaryRow label="Adres">
                  {delivery.address?.street}, {delivery.address?.postcode}{" "}
                  {delivery.address?.city}
                </SummaryRow>
              )}
            </section>

            <section className={`mt-6 ${shopWidgetShell} ${shopWidgetWhite} p-6`}>
              <PaymentMethodSelector
                name="paymentMethod"
                value={paymentMethod}
                onChange={e =>
                  dispatch(
                    updateField({
                      field: "paymentMethod",
                      value: e.target.value,
                    })
                  )
                }
              />
            </section>
          </Form>
        </div>

        <CheckoutSummaryAside
          subtotal={subtotal}
          deliveryCost={deliveryCost}
          fee={fee}
          grandTotal={grandTotal}
          onBack={() => navigate("/koszyk/dostawa")}
        />
      </div>
    </CheckoutShellV2>
  )
}

export const Head = ({ location }) => (
  <Seo
    title="Koszyk — podsumowanie"
    description="Podsumowanie zamówienia książek CEEA Poznań."
    pathname={location?.pathname || "/koszyk/podsumowanie/"}
    robots="noindex,nofollow"
  />
)
export default Podsumowanie2
