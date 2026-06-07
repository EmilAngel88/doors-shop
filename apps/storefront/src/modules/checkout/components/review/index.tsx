"use client"

import { Heading, Text, clx } from "@modules/common/components/ui"

import PaymentButton from "../payment-button"
import { useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

const Review = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards && ((cart as unknown as Record<string, unknown>)?.gift_cards as unknown[])?.length > 0 && cart?.total === 0
  )

  const previousStepsCompleted =
    cart.shipping_address &&
    (cart.shipping_methods?.length ?? 0) > 0 &&
    (cart.payment_collection || paidByGiftcard)
  const projectNote = String(
    ((cart.metadata || {}) as Record<string, unknown>).project_note || ""
  ).trim()
  const metadata = ((cart.metadata || {}) as Record<string, unknown>) || {}
  const requestedServices = [
    metadata.needs_measurement ? "Нужен замер" : null,
    metadata.needs_installation ? "Нужен монтаж" : null,
    metadata.needs_lifting ? "Нужен подъём и занос" : null,
  ].filter(Boolean) as string[]

  return (
    <div className="rounded-[28px] border border-black/5 bg-white px-5 py-5 shadow-[0_20px_60px_rgba(76,52,35,0.04)]">
      <div className="flex flex-row items-center justify-between mb-6">
        <Heading
          level="h2"
          className={clx(
            "flex flex-row text-3xl-regular gap-x-2 items-baseline",
            {
              "opacity-50 pointer-events-none select-none": !isOpen,
            }
          )}
        >
          Финальное подтверждение
        </Heading>
      </div>
      {isOpen && previousStepsCompleted && (
        <>
          <div className="flex items-start gap-x-1 w-full mb-6">
            <div className="w-full">
              <Text className="txt-medium-plus text-ui-fg-base mb-1">
                Нажимая кнопку подтверждения, вы отправляете заказ на проверку
                менеджеру. После этого мы уточним размеры, открывание,
                комплектующие, доставку и монтаж, а затем подтвердим итоговую
                смету и дальнейшие действия по оплате.
              </Text>
            </div>
          </div>
          <div className="mb-6 rounded-[24px] border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-7 text-stone-700">
            <p className="text-xs uppercase tracking-[0.16em] text-stone-400">
              Что менеджер подтвердит
            </p>
            <ul className="mt-3 grid gap-2">
              <li>Размеры, сторону открывания и состав комплекта</li>
              <li>Доставку, подъём, монтаж и итоговую смету</li>
              <li>Сроки, доступность модели и дальнейшие шаги по оплате</li>
            </ul>
          </div>
          {!!requestedServices.length && (
            <div className="mb-6 rounded-[24px] border border-stone-200 bg-white px-4 py-4 text-sm leading-7 text-stone-700">
              <p className="text-xs uppercase tracking-[0.16em] text-stone-400">
                Отмеченные услуги
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {requestedServices.map((service) => (
                  <span
                    key={service}
                    className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-700"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          )}
          {projectNote && (
            <div className="mb-6 rounded-[24px] border border-stone-200 bg-white px-4 py-4 text-sm leading-7 text-stone-700">
              <p className="text-xs uppercase tracking-[0.16em] text-stone-400">
                Ваш комментарий по объекту
              </p>
              <p className="mt-3 whitespace-pre-line">{projectNote}</p>
            </div>
          )}
          <PaymentButton cart={cart} data-testid="submit-order-button" />
        </>
      )}
    </div>
  )
}

export default Review
