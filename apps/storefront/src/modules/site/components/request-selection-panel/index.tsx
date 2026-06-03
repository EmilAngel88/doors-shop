"use client"

import { useMemo } from "react"
import { useRequestSelection } from "@lib/hooks/use-request-selection"
import { getRequestSelectionProduct } from "@lib/request-selection"
import LeadForm from "@modules/site/components/lead-form"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button } from "@modules/common/components/ui"

export default function RequestSelectionPanel() {
  const { items, removeItem, clearItems, count } = useRequestSelection()

  const products = useMemo(
    () =>
      items
        .map((item) => getRequestSelectionProduct(item.slug))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [items]
  )

  const contextNote = products.length
    ? [
        "Подборка клиента:",
        ...products.map(
          (product, index) =>
            `${index + 1}. ${product.title} (${product.series}, ${product.priceFrom})`
        ),
      ].join("\n")
    : ""

  if (!products.length) {
    return (
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-stone-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
            Заявка на подбор
          </p>
          <h1 className="mt-4 font-serif text-4xl text-stone-950">
            Подборка пока пустая
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
            Добавьте модели из каталога, чтобы отправить менеджеру точную заявку
            на расчёт, замер и подбор комплектации.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LocalizedClientLink
              href="/store"
              className="rounded-full bg-stone-950 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800"
            >
              Перейти в каталог
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/catalog/ferroni"
              className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-900 hover:border-stone-950"
            >
              Смотреть Ferroni
            </LocalizedClientLink>
          </div>
        </div>
        <LeadForm
          type="consultation"
          title="Нужна консультация без подборки"
          description="Если модели ещё не выбраны, отправьте обычную заявку. Менеджер поможет определиться по бюджету, размерам и типу дверей."
        />
      </section>
    )
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[32px] border border-stone-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Подборка клиента
            </p>
            <h1 className="mt-4 font-serif text-4xl text-stone-950">
              В заявке {count} {count === 1 ? "модель" : count < 5 ? "модели" : "моделей"}
            </h1>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="small"
            className="rounded-full border-stone-300 text-stone-700"
            onClick={clearItems}
          >
            Очистить
          </Button>
        </div>
        <div className="mt-8 grid gap-4">
          {products.map((product) => (
            <article
              key={product.slug}
              className="rounded-[24px] border border-stone-200 px-5 py-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
                    {product.series}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl text-stone-950">
                    {product.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-stone-600">
                    {product.summary}
                  </p>
                </div>
                <p className="text-lg font-medium text-stone-950">
                  {product.priceFrom}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-stone-200 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-600"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <LocalizedClientLink
                  href={`/catalog/item/${product.slug}`}
                  className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-900 hover:border-stone-950"
                >
                  Открыть карточку
                </LocalizedClientLink>
                <button
                  type="button"
                  onClick={() => removeItem(product.slug)}
                  className="rounded-full border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 hover:border-stone-300 hover:text-stone-900"
                >
                  Убрать
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <LeadForm
        type="consultation"
        title="Отправить подборку менеджеру"
        description="Оставьте контакты. Менеджер подготовит расчёт по выбранным моделям, уточнит размеры и предложит комплектацию."
        contextNote={contextNote}
      />
    </section>
  )
}
