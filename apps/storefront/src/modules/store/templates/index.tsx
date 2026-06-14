import { CatalogFacetMap } from "@lib/catalog-filters"
import RefinementList from "@modules/store/components/refinement-list"
import { getCatalogFacetData } from "@lib/data/products"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { CATALOG_BRANCHES } from "@lib/catalog-structure"
import { COMMERCIAL_PROMISES } from "@lib/door-shop"
import CatalogProducts from "./catalog-products"

const StoreTemplate = async ({
  sortBy,
  page,
  branch,
  segment,
  selectedFacets,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  branch?: string
  segment?: string
  selectedFacets: CatalogFacetMap
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"
  const facetData = await getCatalogFacetData({
    branch,
    facets: selectedFacets,
  })

  return (
    <div className="content-container py-8" data-testid="category-container">
      <div className="mb-10 flex flex-col gap-4 border-b border-stone-200 pb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
          Каталог дверей и комплектующих
        </p>
        <h1
          data-testid="store-page-title"
          className="font-serif text-4xl text-stone-950 md:text-5xl"
        >
          Подберите модель, покрытие и комплектацию под ваш объект
        </h1>
      </div>
      <div className="flex flex-col gap-8 small:flex-row small:items-start">
        <div className="small:min-w-[290px] small:max-w-[290px]">
          <RefinementList
            sortBy={sort}
            branch={branch}
            segment={segment}
            facets={facetData.facets}
            selectedFacets={selectedFacets}
          />
        </div>
        <div className="w-full min-w-0">
          <CatalogProducts
            page={pageNumber}
            sortBy={sort}
            branch={branch}
            segment={segment}
            facetData={facetData}
            countryCode={countryCode}
          />
        </div>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {CATALOG_BRANCHES.map((branch) => (
          <LocalizedClientLink
            key={branch.slug}
            href={`/catalog/${branch.slug}`}
            className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
              {branch.shortTitle}
            </p>
            <h2 className="mt-4 font-serif text-3xl text-stone-950">
              {branch.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              {branch.description}
            </p>
          </LocalizedClientLink>
        ))}
      </div>
      <div className="mt-10 rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
          Как пользоваться каталогом
        </p>
        <h2 className="mt-4 font-serif text-3xl text-stone-950">
          Выбирайте фасеты по бренду, коллекции, отделке и особенностям, чтобы
          быстрее выйти на нужную серию двери.
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">
          Каталог собран вокруг входных дверей Ferroni и межкомнатных моделей
          Мои Двери. Фасетный фильтр показывает только актуальные параметры из
          текущих товаров каталога и помогает быстро собрать релевантную выдачу.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {COMMERCIAL_PROMISES.map((item) => (
          <div
            key={item.title}
            className="rounded-[24px] border border-stone-200 bg-white px-5 py-5 shadow-[0_24px_60px_rgba(15,23,42,0.05)]"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
              Сервис
            </p>
            <h3 className="mt-3 font-serif text-2xl text-stone-950">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StoreTemplate
