"use client"

import { Button, Heading } from "@modules/common/components/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import ProjectNote from "@modules/checkout/components/project-note"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-y-4">
      <Heading level="h2" className="text-[2rem] leading-[2.75rem]">
        Заявка на комплектацию
      </Heading>
      <p className="text-sm leading-7 text-stone-600">
        На следующем шаге вы оставите контакты и параметры объекта. Менеджер
        подтвердит размеры, доставку, монтаж и итоговую смету.
      </p>
      <DiscountCode cart={cart} />
      <Divider />
      <CartTotals totals={cart} />
      <ProjectNote cart={cart} compact />
      <div className="rounded-[24px] border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-7 text-stone-700">
        Предварительная сумма на сайте может уточняться после замера, выбора
        открывания, доборов, наличников и монтажных работ.
      </div>
      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
      >
        <Button className="w-full h-12 rounded-full bg-stone-950 hover:bg-stone-800">
          Перейти к подтверждению заявки
        </Button>
      </LocalizedClientLink>
      <div className="rounded-[24px] border border-[#eadbc9] bg-[linear-gradient(135deg,#fcf7f1_0%,#f4e7da_100%)] px-4 py-4 text-sm leading-7 text-stone-700">
        На этапе подтверждения вы оставите адрес объекта, отметите услуги и
        отправите заявку менеджеру на согласование.
      </div>
    </div>
  )
}

export default Summary
