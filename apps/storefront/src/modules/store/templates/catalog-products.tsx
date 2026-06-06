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
    const activeFilterCount = [branch, segment, style, feature, tone].filter(
      (value) => value && value !== "all"
    ).length

    return (
      <div className="grid gap-6">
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
            <div className="grid w-full grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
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
            <div className="door-panel rounded-[28px] px-5 py-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
                    Актуальные позиции
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-stone-950">
                    Список моделей в каталоге
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    Фильтрами слева можно быстро сузить подбор под бренд, стиль
                    и особенности двери.
                  </p>
                </div>
                <div className="grid gap-2 rounded-[22px] border border-[var(--door-line)] bg-white/75 px-4 py-4 text-sm text-stone-700">
                  <div className="flex items-center justify-between gap-6">
                    <span>Найдено моделей</span>
                    <span className="font-semibold text-stone-950">
                      {filteredProducts.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-6">
                    <span>Активных фильтров</span>
                    <span className="font-semibold text-stone-950">
                      {activeFilterCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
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
