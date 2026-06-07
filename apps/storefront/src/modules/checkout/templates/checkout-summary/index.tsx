import { Heading } from "@modules/common/components/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import ProjectNote from "@modules/checkout/components/project-note"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <div className="sticky top-0 flex flex-col-reverse small:flex-col gap-y-8 py-8 small:py-0 ">
      <div className="flex w-full flex-col rounded-[28px] border border-black/5 bg-white px-5 py-5 shadow-[0_20px_60px_rgba(76,52,35,0.06)]">
        <Divider className="my-6 small:hidden" />
        <Heading
          level="h2"
          className="flex flex-row text-3xl-regular items-baseline"
        >
          Состав заявки
        </Heading>
        <Divider className="my-6" />
        <div className="mb-6 rounded-[24px] border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-7 text-stone-700">
          После оформления менеджер проверит комплектацию, способ доставки,
          монтаж и свяжется с вами для подтверждения итоговых условий.
        </div>
        <div className="mb-6 grid gap-3">
          <div className="rounded-2xl bg-[#fcf8f3] px-4 py-4 text-sm text-stone-700">
            1. Проверим размеры, сторону открывания и состав комплекта.
          </div>
          <div className="rounded-2xl bg-[#fcf8f3] px-4 py-4 text-sm text-stone-700">
            2. Уточним монтаж, подъём, адрес объекта и сроки.
          </div>
          <div className="rounded-2xl bg-[#fcf8f3] px-4 py-4 text-sm text-stone-700">
            3. Подтвердим смету и дальнейшие действия по оплате.
          </div>
        </div>
        <div className="mb-6">
          <ProjectNote cart={cart} compact />
        </div>
        <CartTotals totals={cart} />
        <ItemsPreviewTemplate cart={cart} />
        <div className="my-6">
          <DiscountCode cart={cart} />
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
