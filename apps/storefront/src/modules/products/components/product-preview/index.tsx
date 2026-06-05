import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"
import {
  getDoorCatalogFallbackImage,
  getDoorCategoryLabel,
  getProductBadge,
  getProductFacts,
  getProductImageSet,
  getProductScenarioLabel,
  getProductSignals,
} from "@lib/door-shop"
import RequestSelectionButton from "@modules/site/components/request-selection-button"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })
  const badge = getProductBadge(product)
  const categoryLabel = getDoorCategoryLabel(product)
  const fallbackImage = getDoorCatalogFallbackImage(product)
  const signals = getProductSignals(product)
  const scenarioLabel = getProductScenarioLabel(product)
  const facts = getProductFacts(product).slice(0, 2)

  return (
    <div
      data-testid="product-wrapper"
      className="door-card group flex h-full flex-col overflow-hidden rounded-[28px] p-4 transition-transform hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(57,35,23,0.14)] sm:rounded-[30px] sm:p-5"
    >
      <LocalizedClientLink
        href={`/products/${product.handle}`}
        className="group flex h-full flex-col"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--door-muted)]">
            {categoryLabel}
          </span>
          {badge && (
            <span className="door-chip rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em]">
              {badge}
            </span>
          )}
        </div>
        <div className="overflow-hidden rounded-[22px] border border-[var(--door-line)] bg-[radial-gradient(circle_at_top,_#fbf4eb,_#f0dfcd_62%,_#e6d3be_100%)] sm:rounded-[26px]">
          <Thumbnail
            thumbnail={product.thumbnail || fallbackImage}
            images={getProductImageSet(product)}
            size="full"
            isFeatured={isFeatured}
            className="rounded-none border-0 bg-transparent p-0 shadow-none transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex flex-1 flex-col justify-between gap-4 sm:mt-5 sm:gap-5">
          <div>
            <Text
              className="text-lg font-medium leading-7 text-stone-950 transition-colors group-hover:text-stone-700 sm:text-xl sm:leading-8"
              data-testid="product-title"
            >
              {product.title}
            </Text>
            <div className="mt-3 flex flex-wrap gap-2">
              {signals.map((signal) => (
                <span
                  key={signal}
                  className="door-chip rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em]"
                >
                  {signal}
                </span>
              ))}
            </div>
            <Text className="mt-3 text-sm leading-6 text-stone-600 sm:leading-7">
              {product.description?.slice(0, 110) ||
                "Характеристики, комплектующие и актуальная цена по запросу менеджеру."}
            </Text>
            <Text className="mt-4 text-xs uppercase tracking-[0.18em] text-stone-400">
              {scenarioLabel}
            </Text>
            {!!facts.length && (
              <div className="mt-4 grid gap-2">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="door-card-muted flex items-start justify-between gap-3 rounded-2xl px-3 py-3 text-xs leading-5"
                  >
                    <span className="text-stone-500">{fact.label}</span>
                    <span className="text-right font-medium text-stone-900">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="door-card-muted rounded-[22px] px-4 py-3.5 sm:rounded-[24px] sm:py-4">
            <div className="flex items-center justify-between gap-x-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-400">
                  Цена
                </p>
                {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
              </div>
              <span className="rounded-full border border-[var(--door-line)] bg-white/80 px-3 py-2 text-sm font-medium text-stone-900">
                Подробнее
              </span>
            </div>
          </div>
        </div>
      </LocalizedClientLink>
      {product.handle && (
        <div className="mt-4 sm:mt-5">
          <RequestSelectionButton
            slug={product.handle}
            title={product.title}
            fullWidth
            ctaLabel="В подборку"
          />
        </div>
      )}
    </div>
  )
}
