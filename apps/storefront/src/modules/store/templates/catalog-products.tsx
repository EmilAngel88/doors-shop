import { getCollectionByHandle, listCollections } from "@lib/data/collections"
import { isDemoCommerceLabel } from "@lib/demo-guards"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "./paginated-products"
import ShowcaseProducts from "./showcase-products"

export default async function CatalogProducts({
  page,
  sortBy,
  branch,
  segment,
  countryCode,
}: {
  page: number
  sortBy: SortOptions
  branch?: string
  segment?: string
  countryCode: string
}) {
  if (segment && segment !== "all") {
    return (
      <ShowcaseProducts page={page} sortBy={sortBy} branch={branch} segment={segment} />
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
        <ShowcaseProducts page={page} sortBy={sortBy} branch={branch} segment={segment} />
      )
    }

    const selectedCollection = branch
      ? await getCollectionByHandle(branch)
      : null

    if (branch && !selectedCollection) {
      return (
        <ShowcaseProducts page={page} sortBy={sortBy} branch={branch} segment={segment} />
      )
    }

    return (
      <div className="grid gap-6">
        <div className="rounded-[24px] border border-stone-200 bg-white px-5 py-5 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
            Реальный каталог Medusa
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Витрина уже подтягивает настоящие товары из backend. Scenario-фильтры по назначению пока остаются на showcase-слое, а брендовые ветки и общий каталог работают на реальных product/collection-данных.
          </p>
        </div>
        <PaginatedProducts
          page={page}
          sortBy={sortBy}
          collectionId={selectedCollection?.id}
          countryCode={countryCode}
        />
      </div>
    )
  } catch {
    return (
      <ShowcaseProducts page={page} sortBy={sortBy} branch={branch} segment={segment} />
    )
  }
}
