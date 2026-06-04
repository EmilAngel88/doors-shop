import { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { CATALOG_BRANCHES } from "@lib/catalog-structure"
import { getProductByHandle } from "@lib/data/products"
import {
  getShowcaseProduct,
  parseShowcasePrice,
  SHOWCASE_PRODUCTS,
} from "@lib/showcase-catalog"
import LeadForm from "@modules/site/components/lead-form"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import RequestSelectionButton from "@modules/site/components/request-selection-button"
import { STOREFRONT_PUBLIC_COUNTRY } from "@lib/storefront-country"

type Props = {
  params: Promise<{ countryCode: string; slug: string }>
}

export async function generateStaticParams() {
  return SHOWCASE_PRODUCTS.map((product) => ({
    countryCode: STOREFRONT_PUBLIC_COUNTRY,
    slug: product.slug,
  }))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const product = getShowcaseProduct(params.slug)

  if (!product) {
    return { title: "Каталог" }
  }

  return {
    title: `${product.title} | Империя Дверей`,
    description: product.summary,
  }
}

export default async function ShowcaseProductPage(props: Props) {
  const params = await props.params
  const realProduct = await getProductByHandle({
    countryCode: params.countryCode,
    handle: params.slug,
  }).catch(() => null)

  if (realProduct) {
    redirect(`/${params.countryCode}/products/${params.slug}`)
  }

  const product = getShowcaseProduct(params.slug)

  if (!product) {
    notFound()
  }

  const branch = CATALOG_BRANCHES.find((item) => item.slug === product.branch)
  const branchProducts = SHOWCASE_PRODUCTS.filter((item) => item.branch === product.branch)
  const minBranchPrice = branchProducts.reduce((lowest, item) => {
    const price = parseShowcasePrice(item.priceFrom)

    if (!lowest || price < lowest) {
      return price
    }

    return lowest
  }, 0)
  const projectFlow = [
    "Подбираем серию под ваш объект и бюджет",
    "Уточняем размер, отделку и состав комплекта",
    "Считаем монтаж, доставку и итоговую смету",
  ]

  return (
    <div className="content-container py-10">
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            {product.typeLabel}
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-stone-950">
            {product.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-stone-600">
            {product.summary}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] bg-stone-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                Серия
              </p>
              <p className="mt-3 text-sm font-medium text-stone-900">
                {product.series}
              </p>
            </div>
            <div className="rounded-[24px] bg-stone-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                Цена
              </p>
              <p className="mt-3 text-sm font-medium text-stone-900">
                {product.priceFrom}
              </p>
            </div>
            <div className="rounded-[24px] bg-stone-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                Отделка
              </p>
              <p className="mt-3 text-sm font-medium text-stone-900">
                {product.finish}
              </p>
            </div>
            <div className="rounded-[24px] bg-stone-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                Сценарий
              </p>
              <p className="mt-3 text-sm font-medium text-stone-900">
                {product.useCase}
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-stone-200 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-600"
              >
                {badge}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <RequestSelectionButton slug={product.slug} title={product.title} />
            <LocalizedClientLink
              href="/request"
              className="rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-900 hover:border-stone-950"
            >
              Открыть заявку
            </LocalizedClientLink>
          </div>
          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Характеристики для подбора
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {product.characteristics.map((characteristic) => (
                <div
                  key={characteristic.label}
                  className="rounded-[24px] border border-stone-200 px-5 py-5"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
                    {characteristic.label}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-stone-800">
                    {characteristic.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Что уточняем перед заказом
            </p>
            <ul className="mt-5 grid gap-3">
              {product.facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-2xl border border-stone-200 px-4 py-4 text-sm leading-7 text-stone-700"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 rounded-[28px] bg-stone-50 p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Что обычно входит в расчёт
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-stone-700">
              {product.packageIncludes.map((item) => (
                <li key={item} className="rounded-2xl bg-white px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {branch && (
            <LocalizedClientLink
              href={`/catalog/${branch.slug}`}
              className="mt-8 inline-flex text-sm font-medium text-stone-900"
            >
              Вернуться в раздел {branch.shortTitle}
            </LocalizedClientLink>
          )}
        </div>
        <LeadForm
          type="consultation"
          title="Запросить расчёт комплектации"
          description="Оставьте контакты. Подскажем, какая серия, размер и комплектующие подойдут под ваш проём."
        />
      </section>
      {branch && (
        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Ветка каталога
            </p>
            <h2 className="mt-4 font-serif text-3xl text-stone-950">
              {branch.shortTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              В этом разделе собраны близкие по стилю и назначению модели,
              чтобы быстрее подобрать серию под ваш объект.
            </p>
          </div>
          <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Цена в ветке
            </p>
            <h2 className="mt-4 font-serif text-3xl text-stone-950">
              от {minBranchPrice.toLocaleString("ru-RU")} ₽
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Ориентир по базовым моделям этого направления без учёта полной
              комплектации и монтажа.
            </p>
          </div>
          <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Как идёт продажа
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-stone-700">
              {projectFlow.map((step) => (
                <li key={step} className="rounded-2xl bg-stone-50 px-4 py-3">
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}
