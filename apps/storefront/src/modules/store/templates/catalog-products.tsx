import { getCollectionByHandle, listCollections } from "@lib/data/collections"
import { countSelectedFacetValues } from "@lib/catalog-filters"
import type { CatalogFacet } from "@lib/catalog-filters"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { isDemoCommerceLabel } from "@lib/demo-guards"
import ProductPreview from "@modules/products/components/product-preview"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { sortProducts } from "@lib/util/sort-products"
import ShowcaseProducts from "./showcase-products"

const PAGE_SIZE = 12

const EmptyState = ({ countryCode }: { countryCode: string }) => (
  <div className="rounded-[28px] border border-stone-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
    <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
      Подборка не найдена
    </p>
    <h3 className="mt-4 font-serif text-3xl text-stone-950">
      Под выбранные фильтры сейчас нет подходящих моделей
    </h3>
    <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
      Снимите часть фасетов или вернитесь к общему каталогу. Либо оставьте
      заявку на подбор, и менеджер подберёт ближайшие варианты вручную.
    </p>
    <a
      href={`/${countryCode}/store`}
      className="mt-6 inline-flex rounded-full border border-[var(--door-line)] bg-[var(--door-surface)] px-5 py-3 text-sm font-medium text-stone-900 transition-colors hover:bg-white"
    >
      Сбросить все фильтры
    </a>
  </div>
)

export default async function CatalogProducts({
  page,
  sortBy,
  branch,
  segment,
  facetData,
  countryCode,
}: {
  page: number
  sortBy: SortOptions
  branch?: string
  segment?: string
  facetData: {
    matching_ids: string[]
    count: number
    facets: CatalogFacet[]
  }
  countryCode: string
}) {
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
        />
      )
    }

    const selectedCollection =
      branch && branch !== "all" ? await getCollectionByHandle(branch) : null

    if (branch && branch !== "all" && !selectedCollection) {
      return (
        <ShowcaseProducts
          page={page}
          sortBy={sortBy}
          branch={branch}
          segment={segment}
        />
      )
    }

    if (!facetData.count) {
      return <EmptyState countryCode={countryCode} />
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
        id: facetData.matching_ids.length ? facetData.matching_ids : undefined,
        collection_id:
          !facetData.matching_ids.length && selectedCollection?.id
            ? [selectedCollection.id]
            : undefined,
      },
    })

    const filteredProducts = sortProducts(products, sortBy)

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
    const safePage = Math.min(Math.max(page, 1), totalPages)
    const start = (safePage - 1) * PAGE_SIZE
    const items = filteredProducts.slice(start, start + PAGE_SIZE)
    const activeFilterCount =
      countSelectedFacetValues(facetData.facets) + (branch && branch !== "all" ? 1 : 0)

    return (
      <div className="grid gap-6">
        {!items.length ? (
          <EmptyState countryCode={countryCode} />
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
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
                    Актуальные позиции
                  </p>
                  <p className="mt-2 text-sm leading-7 text-stone-600">
                    Найдено <span className="font-semibold text-stone-950">{facetData.count}</span> моделей.
                    {activeFilterCount > 0
                      ? ` Выбрано параметров: ${activeFilterCount}.`
                      : " Уточните подбор в верхнем блоке, если хотите сузить выдачу."}
                  </p>
                </div>
                <a
                  href={`/${countryCode}/store`}
                  className="rounded-full border border-[var(--door-line)] bg-white/80 px-4 py-3 text-sm font-medium text-stone-900 transition-colors hover:border-[var(--door-accent)]"
                >
                  Открыть все модели
                </a>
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
      />
    )
  }
}
