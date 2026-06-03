"use client"

import { getProductFacts } from "@lib/door-shop"
import { HttpTypes } from "@medusajs/types"

import Accordion from "./accordion"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const facts = getProductFacts(product)

  const tabs = [
    {
      label: "Характеристики",
      component: <ProductInfoTab facts={facts} />,
    },
    {
      label: "Замер, доставка и монтаж",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple">
        {tabs.map((tab) => (
          <Accordion.Item
            key={tab.label}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({
  facts,
}: {
  facts: { label: string; value: string }[]
}) => {
  return (
    <div className="py-8 text-small-regular">
      <div className="grid gap-4">
        {facts.length ? (
          facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-start justify-between gap-8 border-b border-stone-100 pb-3"
            >
              <span className="text-stone-500">{fact.label}</span>
              <span className="text-right font-medium text-stone-900">
                {fact.value}
              </span>
            </div>
          ))
        ) : (
          <div className="text-stone-500">
            Подробные характеристики уточняются менеджером по выбранной
            комплектации.
          </div>
        )}
      </div>
    </div>
  )
}

const ShippingInfoTab = () => {
  const items = [
    {
      title: "Замер перед заказом",
      text: "Рекомендуем начинать с замера, чтобы сразу подобрать размер, доборы и монтажную схему без переделок на объекте.",
    },
    {
      title: "Доставка и подъём",
      text: "Состав доставки, сроки и стоимость подтверждаются после адреса и комплектации заказа.",
    },
    {
      title: "Монтаж под ключ",
      text: "Можно оформить установку вместе с покупкой двери, наличников, коробки и фурнитуры в одном заказе.",
    },
  ]

  return (
    <div className="py-8 text-small-regular">
      <div className="grid grid-cols-1 gap-y-8">
        {items.map((item) => (
          <div key={item.title}>
            <span className="font-semibold text-stone-900">{item.title}</span>
            <p className="mt-2 max-w-sm text-stone-600">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductTabs
