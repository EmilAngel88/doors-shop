import { CATALOG_BRANCHES, getCatalogBranch } from "@lib/catalog-structure"
import { getCollectionByHandle } from "@lib/data/collections"
import {
  getShowcaseProductsByBranch,
  parseShowcasePrice,
} from "@lib/showcase-catalog"
import LeadForm from "@modules/site/components/lead-form"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ShowcaseCard from "@modules/site/components/showcase-card"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import { STOREFRONT_PUBLIC_COUNTRY } from "@lib/storefront-country"

export const dynamic = "force-dynamic"

type Props = {
  params: Promise<{ countryCode: string; slug: string }>
}

export async function generateStaticParams() {
  const countries = [STOREFRONT_PUBLIC_COUNTRY]

  return countries.flatMap((countryCode) =>
    CATALOG_BRANCHES.map((branch) => ({
      countryCode,
      slug: branch.slug,
    }))
  )
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const branch = getCatalogBranch(params.slug)

  if (!branch) {
    return {
      title: "Каталог",
    }
  }

  return {
    title: `${branch.title} | Империя Дверей`,
    description: branch.description,
  }
}

export default async function CatalogBranchPage(props: Props) {
  const params = await props.params
  const branch = getCatalogBranch(params.slug)

  if (!branch) {
    notFound()
  }

  const showcaseProducts = getShowcaseProductsByBranch(branch.slug as "ferroni" | "moi-dveri")
  const collection = await getCollectionByHandle(branch.slug).catch(() => null)
  const minPrice = showcaseProducts.reduce((lowest, product) => {
    const price = parseShowcasePrice(product.priceFrom)

    if (!lowest || price < lowest) {
      return price
    }

    return lowest
  }, 0)

  return (
    <div className="content-container py-10">
      <section
        className={`rounded-[36px] border border-stone-200 bg-gradient-to-br ${branch.accent} px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)] lg:px-12`}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-stone-600">
          Каталожное направление
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-stone-950">
          {branch.title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-stone-700">
          {branch.description}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-[24px] bg-white/75 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
              Источник
            </p>
            <p className="mt-3 text-sm font-medium text-stone-900">
              {branch.sourceCatalog}
            </p>
          </div>
          <div className="rounded-[24px] bg-white/75 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
              Объём каталога
            </p>
            <p className="mt-3 text-sm font-medium text-stone-900">
              {branch.pageCount} страниц
            </p>
          </div>
          <div className="rounded-[24px] bg-white/75 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
              Дальше по проекту
            </p>
            <p className="mt-3 text-sm font-medium text-stone-900">
              Импорт структуры в Medusa и наполнение карточек
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-6">
          {branch.summary.map((item) => (
            <div
              key={item}
              className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
            >
              <p className="text-sm leading-7 text-stone-700">{item}</p>
            </div>
          ))}
        </div>
        <LeadForm
          type="consultation"
          title={`Подобрать ${branch.shortTitle}`}
          description="Оставьте заявку. Подскажем серию, размеры, покрытие и итоговую комплектацию."
        />
      </section>

      <section className="mt-12">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Структура каталога
            </p>
            <h2 className="mt-3 font-serif text-4xl text-stone-950">
              Как переносим это направление в магазин
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="text-sm font-medium text-stone-700 hover:text-stone-950"
          >
            Вернуться в каталог
          </LocalizedClientLink>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {branch.sections.map((section) => (
            <div
              key={section.title}
              className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
            >
              <h3 className="font-serif text-3xl text-stone-950">
                {section.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {section.description}
              </p>
              <ul className="mt-6 grid gap-3 text-sm leading-7 text-stone-700">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-2xl bg-stone-50 px-4 py-3">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      {!!showcaseProducts.length && (
        <section className="mt-12 rounded-[32px] border border-stone-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <div className="grid gap-4 lg:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                Серий в витрине
              </p>
              <p className="mt-3 font-serif text-4xl text-stone-950">
                {showcaseProducts.length}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                Базовая цена входа
              </p>
              <p className="mt-3 font-serif text-4xl text-stone-950">
                от {minPrice.toLocaleString("ru-RU")} ₽
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                Формат продажи
              </p>
              <p className="mt-3 text-sm leading-7 text-stone-700">
                Подбор серии, расчёт комплектации, замер и монтаж через менеджера.
              </p>
            </div>
          </div>
        </section>
      )}
      {collection && (
        <section className="mt-12">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Реальные товары Medusa
              </p>
              <h2 className="mt-3 font-serif text-4xl text-stone-950">
                Текущая живая витрина по ветке {branch.shortTitle}
              </h2>
            </div>
            <LocalizedClientLink
              href={`/collections/${collection.handle}`}
              className="text-sm font-medium text-stone-700 hover:text-stone-950"
            >
              Открыть всю коллекцию
            </LocalizedClientLink>
          </div>
          <PaginatedProducts
            page={1}
            sortBy="created_at"
            collectionId={collection.id}
            countryCode={params.countryCode}
          />
        </section>
      )}
      {!!showcaseProducts.length && (
        <section className="mt-12">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Предметная витрина
            </p>
            <h2 className="mt-3 font-serif text-4xl text-stone-950">
              Сценарные карточки и быстрые подборки для этой ветки
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {showcaseProducts.map((product) => (
              <ShowcaseCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
