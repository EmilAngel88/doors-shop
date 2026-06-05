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
      <section className="content-container py-10 sm:py-16">
        <div className="door-panel mb-8 rounded-[28px] px-5 py-6 sm:mb-10 sm:rounded-[36px] sm:px-8 sm:py-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
            Основные направления
          </p>
          <h2 className="mt-3 font-serif text-2xl text-stone-950 sm:text-3xl md:text-4xl">
            Подбираем двери не по одной серии, а по сценарию объекта: квартира,
            частный дом, комнаты, проходные зоны и монтажные ограничения.
          </h2>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-2">
            {CATALOG_BRANCHES.map((branch) => (
              <LocalizedClientLink
                key={branch.slug}
                href={`/catalog/${branch.slug}`}
                className="door-card-muted rounded-[22px] p-5 transition-transform hover:-translate-y-1 sm:rounded-[28px] sm:p-6"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--door-muted)]">
                  {branch.shortTitle}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-stone-950 sm:mt-4 sm:text-3xl">
                  {branch.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-600 sm:leading-7">
                  {branch.description}
                </p>
              </LocalizedClientLink>
            ))}
          </div>
        </div>
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
              Основные ветки
            </p>
            <h2 className="mt-3 font-serif text-2xl text-stone-950 sm:text-3xl md:text-4xl">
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
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {CATALOG_BRANCHES.map((branch) => (
            <LocalizedClientLink
              key={branch.slug}
              href={`/catalog/${branch.slug}`}
              className="door-card group rounded-[22px] p-5 transition-transform hover:-translate-y-1 sm:rounded-[28px] sm:p-7"
            >
              <h3 className="font-serif text-2xl text-stone-950 sm:text-3xl">
                {branch.shortTitle}
              </h3>
              <p className="mt-3 text-sm leading-6 text-stone-600 sm:leading-7">
                {branch.description}
              </p>
              <span className="mt-6 inline-flex text-sm font-medium text-stone-900 sm:mt-8">
                Смотреть раздел
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </section>
      <section className="content-container py-6 sm:py-8">
        <div className="mb-8 grid gap-4 sm:mb-10 sm:gap-6 lg:grid-cols-4">
          {COMMERCIAL_PROMISES.map((item) => (
            <div
              key={item.title}
              className="door-card rounded-[22px] p-5 sm:rounded-[28px] sm:p-6"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--door-muted)]">
                Преимущество
              </p>
              <h3 className="mt-3 font-serif text-2xl text-stone-950 sm:mt-4">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-stone-600 sm:leading-7">
                {item.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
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
              className="door-card rounded-[28px] p-7"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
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
        <div className="door-panel rounded-[36px] px-8 py-10 lg:px-12">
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
              className="door-card rounded-[28px] p-6"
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
        <div className="door-dark-panel rounded-[36px] px-8 py-10 text-white lg:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-300">
            Как идёт заказ
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.title} className="rounded-[24px] bg-white/8 p-5">
                <h3 className="font-serif text-2xl text-white">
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
        <div className="door-panel grid gap-8 rounded-[36px] px-8 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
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
                className="door-card rounded-2xl px-4 py-4 text-sm leading-7 text-stone-700"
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
