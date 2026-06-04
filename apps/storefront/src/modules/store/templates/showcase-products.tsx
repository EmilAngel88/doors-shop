import { Pagination } from "@modules/store/components/pagination"
import ShowcaseCard from "@modules/site/components/showcase-card"
import {
  parseShowcasePrice,
  SHOWCASE_PRODUCTS,
  SHOWCASE_SEGMENTS,
  ShowcaseProduct,
} from "@lib/showcase-catalog"
import { matchesShowcaseCatalogFilters } from "@lib/catalog-filters"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const PAGE_SIZE = 6

const sortShowcaseProducts = (
  products: ShowcaseProduct[],
  sortBy: SortOptions
) => {
  const sorted = [...products]

  if (sortBy === "price_asc") {
    sorted.sort(
      (a, b) => parseShowcasePrice(a.priceFrom) - parseShowcasePrice(b.priceFrom)
    )
  } else if (sortBy === "price_desc") {
    sorted.sort(
      (a, b) => parseShowcasePrice(b.priceFrom) - parseShowcasePrice(a.priceFrom)
    )
  }

  return sorted
}

export default function ShowcaseProducts({
  page,
  sortBy,
  branch,
  segment,
  style,
  feature,
  tone,
}: {
  page: number
  sortBy: SortOptions
  branch?: string
  segment?: string
  style?: string
  feature?: string
  tone?: string
}) {
  const filtered = SHOWCASE_PRODUCTS.filter((product) => {
    const matchesBranch = branch ? product.branch === branch : true
    const matchesSegment =
      segment && segment !== "all" ? product.segment === segment : true
    const matchesFilters = matchesShowcaseCatalogFilters(product, {
      style,
      feature,
      tone,
    })

    return matchesBranch && matchesSegment && matchesFilters
  })

  const sorted = sortShowcaseProducts(filtered, sortBy)
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const safePage = Math.min(Math.max(page, 1), totalPages)
  const start = (safePage - 1) * PAGE_SIZE
  const items = sorted.slice(start, start + PAGE_SIZE)
  const activeSegmentLabel =
    SHOWCASE_SEGMENTS.find((item) => item.value === segment)?.label ?? null

  return (
    <>
      {!items.length ? (
        <div className="rounded-[28px] border border-stone-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
            Результаты фильтрации
          </p>
          <h3 className="mt-4 font-serif text-3xl text-stone-950">
            Под выбранные параметры сейчас нет подходящих моделей
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
            {activeSegmentLabel
              ? `Для сценария «${activeSegmentLabel}» сейчас нет готовой подборки. Попробуйте изменить фильтры или оставьте заявку на подбор.`
              : "Попробуйте изменить фильтры или оставьте заявку на подбор, и менеджер поможет собрать варианты под ваш объект."}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => (
            <ShowcaseCard key={product.slug} product={product} />
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <Pagination
          page={safePage}
          totalPages={totalPages}
          data-testid="showcase-pagination"
        />
      )}
    </>
  )
}
