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

  return (
    <div
      data-testid="product-wrapper"
      className="flex h-full flex-col overflow-hidden rounded-[28px] border border-stone-200 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1"
    >
      <LocalizedClientLink
        href={`/products/${product.handle}`}
        className="group flex h-full flex-col"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-stone-400">
            {categoryLabel}
          </span>
          {badge && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-amber-900">
              {badge}
            </span>
          )}
        </div>
        <Thumbnail
          thumbnail={product.thumbnail || fallbackImage}
          images={getProductImageSet(product)}
          size="full"
          isFeatured={isFeatured}
        />
        <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
          <div>
            <Text
              className="text-lg font-medium leading-7 text-stone-950 transition-colors group-hover:text-stone-700"
              data-testid="product-title"
            >
              {product.title}
            </Text>
            <div className="mt-3 flex flex-wrap gap-2">
              {signals.map((signal) => (
                <span
                  key={signal}
                  className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-600"
                >
                  {signal}
                </span>
              ))}
            </div>
            <Text className="mt-2 text-sm leading-6 text-stone-600">
              {product.description?.slice(0, 110) ||
                "Характеристики, комплектующие и актуальная цена по запросу менеджеру."}
            </Text>
            <Text className="mt-3 text-xs uppercase tracking-[0.18em] text-stone-400">
              {scenarioLabel}
            </Text>
          </div>
          <div className="flex items-center justify-between gap-x-2 border-t border-stone-100 pt-4">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
            <span className="text-sm font-medium text-stone-900">Подробнее</span>
          </div>
        </div>
      </LocalizedClientLink>
      {product.handle && (
        <div className="mt-4">
          <RequestSelectionButton
            slug={product.handle}
            title={product.title}
            fullWidth
          />
        </div>
      )}
    </div>
  )
}
