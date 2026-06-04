import { getCollectionByHandle, listCollections } from "@lib/data/collections"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { matchesLiveCatalogFilters } from "@lib/catalog-filters"
import { isDemoCommerceLabel } from "@lib/demo-guards"
import ProductPreview from "@modules/products/components/product-preview"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { sortProducts } from "@lib/util/sort-products"
import ShowcaseProducts from "./showcase-products"

const PAGE_SIZE = 12

export default async function CatalogProducts({
  page,
  sortBy,
  branch,
  segment,
  style,
  feature,
  tone,
  countryCode,
}: {
  page: number
  sortBy: SortOptions
  branch?: string
  segment?: string
  style?: string
  feature?: string
  tone?: string
  countryCode: string
}) {
  if (segment && segment !== "all") {
    return (
      <ShowcaseProducts
        page={page}
        sortBy={sortBy}
        branch={branch}
        segment={segment}
        style={style}
        feature={feature}
        tone={tone}
      />
    )
  }

  try {
    const { collections } = await listCollections({
      fields: "id,handle,title",
    })

    const curatedCollections = collections.filter(
      (collection) =>
        !isDemoCommerceLabel(collection.title) &&
        !isDemoCommerceLabel(collection.handle)
    )

    if (!curatedCollections.length) {
      return (
        <ShowcaseProducts
          page={page}
          sortBy={sortBy}
          branch={branch}
          segment={segment}
          style={style}
          feature={feature}
          tone={tone}
        />
      )
    }

    const selectedCollection = branch
      ? await getCollectionByHandle(branch)
      : null

    if (branch && !selectedCollection) {
      return (
        <ShowcaseProducts
          page={page}
          sortBy={sortBy}
          branch={branch}
          segment={segment}
          style={style}
          feature={feature}
          tone={tone}
        />
      )
    }

    const region = await getRegion(countryCode)

    if (!region) {
      return null
    }

    const {
      response: { products },
    } = await listProducts({
      pageParam: 1,
      countryCode,
      queryParams: {
        limit: 100,
        collection_id: selectedCollection?.id ? [selectedCollection.id] : undefined,
      },
    })

    const filteredProducts = sortProducts(products, sortBy).filter((product) =>
      matchesLiveCatalogFilters(product, {
        style,
        feature,
        tone,
      })
    )

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
    const safePage = Math.min(Math.max(page, 1), totalPages)
    const start = (safePage - 1) * PAGE_SIZE
    const items = filteredProducts.slice(start, start + PAGE_SIZE)

    return (
      <div className="grid gap-6">
        <div className="rounded-[24px] border border-stone-200 bg-white px-5 py-5 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
            Актуальные позиции
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            В этом разделе собраны актуальные модели по выбранному направлению.
            Используйте фильтры, чтобы сузить подбор по стилю, особенностям и
            общему тону двери.
          </p>
        </div>
        {!items.length ? (
          <div className="rounded-[28px] border border-stone-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Подборка не найдена
            </p>
            <h3 className="mt-4 font-serif text-3xl text-stone-950">
              Под выбранные фильтры сейчас нет подходящих моделей
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
              Измените стиль, особенность или оттенок. Либо оставьте заявку на
              подбор, и менеджер подберёт ближайшие варианты вручную.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 w-full small:grid-cols-3 medium:grid-cols-4 gap-x-6 gap-y-8">
              {items.map((product) => (
                <div key={product.id}>
                  <ProductPreview product={product} region={region} />
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <Pagination
                page={safePage}
                totalPages={totalPages}
                data-testid="product-pagination"
              />
            )}
          </>
        )}
      </div>
    )
  } catch {
    return (
      <ShowcaseProducts
        page={page}
        sortBy={sortBy}
        branch={branch}
        segment={segment}
        style={style}
        feature={feature}
        tone={tone}
      />
    )
  }
}
