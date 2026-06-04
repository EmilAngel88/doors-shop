import { Metadata } from "next"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import LeadForm from "@modules/site/components/lead-form"
import { PROMOTION_SCENARIOS } from "@lib/door-shop"

export const metadata: Metadata = {
  title: "Акции",
  description: "Подборки, спецпредложения и консультация по комплектации дверей.",
}

export default async function PromotionsPage() {
  const { collections } = await listCollections({
    fields: "id,handle,title",
  })

  const offers = [
    "Бесплатный замер при заказе дверей с установкой",
    "Комплектация объекта: дверь + фурнитура + монтаж в одном расчёте",
    "Помощь в подборе нестандартных размеров и доборов",
  ]

  return (
    <div className="content-container py-10">
      <section className="rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
          Акции и предложения
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-stone-950">
          Подборки каталога и сервисные предложения для заказа дверей.
        </h1>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {offers.map((offer) => (
            <div
              key={offer}
              className="rounded-[24px] border border-stone-200 bg-stone-50 p-6 text-sm leading-7 text-stone-700"
            >
              {offer}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-6">
          {PROMOTION_SCENARIOS.map((item) => (
            <div
              key={item.title}
              className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
                Сценарий предложения
              </p>
              <h2 className="mt-4 font-serif text-3xl text-stone-950">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {item.text}
              </p>
            </div>
          ))}
          {(collections || []).slice(0, 6).map((collection) => (
            <LocalizedClientLink
              key={collection.id}
              href={`/collections/${collection.handle}`}
              className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
                Коллекция
              </p>
              <h2 className="mt-4 font-serif text-3xl text-stone-950">
                {collection.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Откройте подборку и используйте её как быстрый вход в релевантные
                модели каталога.
              </p>
            </LocalizedClientLink>
          ))}
        </div>
        <LeadForm
          type="consultation"
          title="Запросить спецпредложение"
          description="Если подбираете двери на несколько помещений, оставьте заявку. Подготовим удобный сценарий комплектации."
        />
      </section>
    </div>
  )
}
