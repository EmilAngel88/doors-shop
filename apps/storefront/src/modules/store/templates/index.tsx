import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { CATALOG_BRANCHES } from "@lib/catalog-structure"
import ShowcaseProducts from "./showcase-products"

const StoreTemplate = ({
  sortBy,
  page,
  branch,
  segment,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  branch?: string
  segment?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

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
      <div className="mb-10 grid gap-6 lg:grid-cols-2">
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
      <div className="mb-10 rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
          Текущее состояние витрины
        </p>
        <h2 className="mt-4 font-serif text-3xl text-stone-950">
          Сейчас каталог перестраивается с demo-ассортимента на реальные
          направления Ferroni и Мои Двери.
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">
          На этом этапе `/store` работает как точка входа в реальные ветки
          каталога. Следующий шаг в проекте — перенос настоящих моделей и
          характеристик из PDF-каталогов в Medusa.
        </p>
      </div>
      <div className="flex flex-col small:flex-row small:items-start">
        <RefinementList sortBy={sort} branch={branch} segment={segment} />
        <div className="w-full">
          <ShowcaseProducts
            page={pageNumber}
            sortBy={sort}
            branch={branch}
            segment={segment}
          />
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
