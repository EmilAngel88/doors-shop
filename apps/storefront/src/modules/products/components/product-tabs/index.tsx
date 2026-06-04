"use client"

import {
  getProductEstimateItems,
  getProductFacts,
  getProductMountingChecklist,
  getProductOrderFlow,
} from "@lib/door-shop"
import { HttpTypes } from "@medusajs/types"

import Accordion from "./accordion"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const facts = getProductFacts(product)
  const estimateItems = getProductEstimateItems(product)
  const orderFlow = getProductOrderFlow(product)
  const mountingChecklist = getProductMountingChecklist(product)

  const tabs = [
    {
      label: "Характеристики",
      component: <ProductInfoTab facts={facts} />,
    },
    {
      label: "Комплектация и расчёт",
      component: <EstimateTab items={estimateItems} />,
    },
    {
      label: "Как идёт заказ",
      component: <OrderFlowTab items={orderFlow} />,
    },
    {
      label: "Замер, доставка и монтаж",
      component: <ShippingInfoTab items={mountingChecklist} />,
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

const EstimateTab = ({ items }: { items: string[] }) => {
  return (
    <div className="py-8 text-small-regular">
      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-stone-700"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

const OrderFlowTab = ({ items }: { items: string[] }) => {
  return (
    <div className="py-8 text-small-regular">
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div
            key={item}
            className="flex items-start gap-4 rounded-2xl border border-stone-200 px-4 py-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-medium text-white">
              {index + 1}
            </span>
            <p className="text-stone-700">{item}</p>
          </div>
        ))}
      </div>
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

const ShippingInfoTab = ({ items }: { items: string[] }) => {
  const serviceSteps = [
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
      <div className="grid gap-6">
        <div className="grid grid-cols-1 gap-y-8">
          {serviceSteps.map((item) => (
            <div key={item.title}>
              <span className="font-semibold text-stone-900">{item.title}</span>
              <p className="mt-2 max-w-sm text-stone-600">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[24px] border border-stone-200 bg-stone-50 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
            Что проверяем перед монтажом
          </p>
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <div key={item} className="rounded-2xl bg-white px-4 py-3 text-stone-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
