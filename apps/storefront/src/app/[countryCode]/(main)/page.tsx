import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import LeadForm from "@modules/site/components/lead-form"
import { CATALOG_BRANCHES } from "@lib/catalog-structure"
import { isDemoCommerceLabel } from "@lib/demo-guards"
import {
  COMMERCIAL_PROMISES,
  PROMOTION_SCENARIOS,
  SERVICE_CARDS,
  SHOWROOM_FACTS,
  WORKFLOW_STEPS,
} from "@lib/door-shop"

export const metadata: Metadata = {
  title: "Империя Дверей",
  description:
    "Магазин входных и межкомнатных дверей, комплектующих и услуг монтажа.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const [collectionsData] = await Promise.all([
    listCollections({
      fields: "id, handle, title",
    }),
  ])
  const { collections } = collectionsData

  if (!collections || !region) {
    return null
  }
  const curatedCollections = collections.filter(
    (collection) => !isDemoCommerceLabel(collection.title)
  )

  return (
    <>
      <Hero />
      <section className="content-container py-16">
        <div className="mb-10 rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Основные направления
          </p>
          <h2 className="mt-3 font-serif text-3xl text-stone-950 md:text-4xl">
            Подбираем двери не по одной серии, а по сценарию объекта: квартира,
            частный дом, комнаты, проходные зоны и монтажные ограничения.
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {CATALOG_BRANCHES.map((branch) => (
              <LocalizedClientLink
                key={branch.slug}
                href={`/catalog/${branch.slug}`}
                className="rounded-[28px] bg-stone-50 p-6 transition-transform hover:-translate-y-1"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-stone-500">
                  {branch.shortTitle}
                </p>
                <h3 className="mt-4 font-serif text-3xl text-stone-950">
                  {branch.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {branch.description}
                </p>
              </LocalizedClientLink>
            ))}
          </div>
        </div>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Основные ветки
            </p>
            <h2 className="mt-3 font-serif text-3xl text-stone-950 md:text-4xl">
              Быстрый вход в ключевые разделы каталога
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="text-sm font-medium text-stone-700 hover:text-stone-950"
          >
            Открыть весь каталог
          </LocalizedClientLink>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {CATALOG_BRANCHES.map((branch, index) => (
            <LocalizedClientLink
              key={branch.slug}
              href={`/catalog/${branch.slug}`}
              className="group rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                0{index + 1}
              </p>
              <h3 className="mt-10 font-serif text-3xl text-stone-950">
                {branch.shortTitle}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {branch.description}
              </p>
              <span className="mt-8 inline-flex text-sm font-medium text-stone-900">
                Смотреть раздел
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </section>
      <section className="content-container py-8">
        <div className="mb-10 grid gap-6 lg:grid-cols-4">
          {COMMERCIAL_PROMISES.map((item) => (
            <div
              key={item.title}
              className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
                Преимущество
              </p>
              <h3 className="mt-4 font-serif text-2xl text-stone-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Услуги
            </p>
            <h2 className="mt-3 font-serif text-3xl text-stone-950 md:text-4xl">
              Помогаем не только выбрать модель, но и довести её до установки
            </h2>
          </div>
          <LocalizedClientLink
            href="/services"
            className="text-sm font-medium text-stone-700 hover:text-stone-950"
          >
            Смотреть услуги
          </LocalizedClientLink>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICE_CARDS.map((service) => (
            <div
              key={service.slug}
              className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                {service.label}
              </p>
              <h3 className="mt-4 font-serif text-3xl text-stone-950">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="content-container py-8">
        <div className="rounded-[36px] border border-stone-200 bg-[linear-gradient(180deg,_#fffdfa_0%,_#f4ede4_100%)] px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)] lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Типовые сценарии
              </p>
              <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-stone-950">
                Для квартиры, дома или нескольких помещений собираем один
                понятный маршрут заказа.
              </h2>
            </div>
            <LocalizedClientLink
              href="/request"
              className="text-sm font-medium text-stone-700 hover:text-stone-950"
            >
              Оставить заявку на подбор
            </LocalizedClientLink>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PROMOTION_SCENARIOS.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-white/80 bg-white/80 p-6"
              >
                <p className="font-serif text-2xl text-stone-950">
                  {item.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="content-container py-8">
        <div className="rounded-[36px] border border-stone-200 bg-stone-950 px-8 py-10 text-white shadow-[0_24px_60px_rgba(15,23,42,0.06)] lg:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
            Как идёт заказ
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step, index) => (
              <div key={step.title} className="rounded-[24px] bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-serif text-2xl text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="content-container py-8">
        <div className="grid gap-8 rounded-[36px] border border-stone-200 bg-[linear-gradient(180deg,_#fffdfa_0%,_#f4ede4_100%)] px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)] lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Что получает клиент
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-stone-950">
              Не просто каталог, а полный маршрут от подбора двери до монтажа на
              объекте.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-600">
              Сначала помогаем выбрать модель и комплектацию, затем считаем
              смету, фиксируем замер и держим заказ до установки.
            </p>
          </div>
          <div className="grid gap-3">
            {SHOWROOM_FACTS.map((fact) => (
              <div
                key={fact}
                className="rounded-2xl border border-white/80 bg-white/80 px-4 py-4 text-sm leading-7 text-stone-700"
              >
                {fact}
              </div>
            ))}
          </div>
        </div>
      </section>
      {!!curatedCollections.length && (
        <div className="py-6">
          <ul className="flex flex-col gap-x-6">
            <FeaturedProducts collections={curatedCollections} region={region} />
          </ul>
        </div>
      )}
      <section className="content-container py-16">
        <div className="grid gap-8 rounded-[36px] bg-stone-950 px-8 py-10 text-white lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              Бесплатный замер
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight">
              Зафиксируем проём, подберём комплектацию и заранее исключим
              ошибки на монтаже.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-300">
              Если выбираете двери для квартиры, дома или коммерческого
              помещения, начните с замера. Так мы сможем точнее подобрать
              размер, доборы, наличники и монтажную схему.
            </p>
          </div>
          <LeadForm
            type="measurement"
            title="Заказать замер"
            description="Оставьте контакты. Менеджер согласует дату, адрес и тип дверей."
          />
        </div>
      </section>
    </>
  )
}
