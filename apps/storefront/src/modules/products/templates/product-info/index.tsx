import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import {
  getDoorCategoryLabel,
  getProductBadge,
  getProductFacts,
  getProductScenarioLabel,
  getProductSignals,
} from "@lib/door-shop"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const facts = getProductFacts(product).slice(0, 6)
  const badge = getProductBadge(product)
  const category = getDoorCategoryLabel(product)
  const signals = getProductSignals(product)
  const scenarioLabel = getProductScenarioLabel(product)

  return (
    <div id="product-info">
      <div className="mx-auto flex flex-col gap-y-4 lg:max-w-[560px] lg:gap-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-stone-300 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-stone-500">
            {category}
          </span>
          {badge && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-amber-900">
              {badge}
            </span>
          )}
        </div>
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-medium text-stone-500 hover:text-stone-700"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        <Heading
          level="h2"
          className="font-serif text-[32px] leading-tight text-stone-950 md:text-5xl"
          data-testid="product-title"
        >
          {product.title}
        </Heading>
        <div className="flex flex-wrap gap-2">
          {signals.map((signal) => (
            <span
              key={signal}
              className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-700"
            >
              {signal}
            </span>
          ))}
        </div>
        <div className="rounded-[18px] border border-stone-200 bg-white px-4 py-4 text-sm leading-6 text-stone-700 shadow-[0_12px_30px_rgba(15,23,42,0.04)] sm:rounded-[20px] sm:leading-7">
          <span className="text-xs uppercase tracking-[0.18em] text-stone-400">
            Сценарий применения
          </span>
          <p className="mt-2 font-medium text-stone-900">{scenarioLabel}</p>
        </div>

        <Text
          className="whitespace-pre-line text-base leading-7 text-stone-600 sm:leading-8"
          data-testid="product-description"
        >
          {product.description ||
            "Характеристики, комплектующие и окончательная комплектация согласовываются менеджером после уточнения размеров, направления открывания и способа монтажа."}
        </Text>
        <div className="rounded-[20px] border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-6 text-stone-700 sm:rounded-[24px] sm:px-5 sm:py-5 sm:leading-7">
          Предварительная цена и конфигурация уточняются менеджером после
          проверки размера проёма, открывания, доборов, наличников и монтажа.
        </div>
        {!!facts.length && (
          <div className="grid gap-3 rounded-[24px] border border-stone-200 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.05)] sm:rounded-[28px] sm:p-5">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0 sm:gap-6"
              >
                <span className="text-sm text-stone-500">{fact.label}</span>
                <span className="text-right text-sm font-medium text-stone-900">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductInfo
