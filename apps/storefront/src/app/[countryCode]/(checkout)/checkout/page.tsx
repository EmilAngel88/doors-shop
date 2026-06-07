import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Подтверждение заявки",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="content-container py-12">
      <div className="mb-10 rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
          Подтверждение заявки
        </p>
        <h1 className="mt-4 font-serif text-4xl text-stone-950">
          Оформление заявки на двери, комплектующие и монтаж
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">
          После заполнения контактов и параметров заказа менеджер проверит
          состав комплектации, уточнит размеры проёма, доставку и монтаж.
          Оплата и окончательная смета подтверждаются после согласования.
        </p>
        <div className="mt-6 grid gap-3 small:grid-cols-4">
          {[
            "Контакты и объект",
            "Доставка и монтаж",
            "Способ оплаты",
            "Финальное подтверждение",
          ].map((step, index) => (
            <div
              key={step}
              className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-stone-700"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-stone-400">
                Шаг {index + 1}
              </p>
              <p className="mt-2 font-medium text-stone-900">{step}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-x-40 small:grid-cols-[1fr_416px]">
      <PaymentWrapper cart={cart}>
        <CheckoutForm cart={cart} customer={customer} />
      </PaymentWrapper>
      <CheckoutSummary cart={cart} />
      </div>
    </div>
  )
}
