import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"
import { isDemoCommerceLabel } from "@lib/demo-guards"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts) {
    return null
  }

  const curatedProducts = pricedProducts.filter(
    (product) =>
      !isDemoCommerceLabel(product.title) && !isDemoCommerceLabel(product.handle)
  )

  if (!curatedProducts.length) {
    return null
  }

  return (
    <div className="content-container py-12 small:py-20">
      <div className="mb-8 flex items-end justify-between gap-5">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Подборка каталога
          </p>
          <h2 className="mt-3 font-serif text-3xl text-stone-950">
            {collection.title}
          </h2>
        </div>
        <InteractiveLink href={`/collections/${collection.handle}`}>
          Смотреть все
        </InteractiveLink>
      </div>
      <ul className="grid grid-cols-1 gap-6 small:grid-cols-2 medium:grid-cols-3">
        {curatedProducts.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </div>
  )
}
