import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ShowcaseProduct } from "@lib/showcase-catalog"

export default function ShowcaseCard({
  product,
}: {
  product: ShowcaseProduct
}) {
  return (
    <LocalizedClientLink
      href={`/catalog/item/${product.slug}`}
      className="group block h-full"
    >
      <article className="flex h-full flex-col rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
            {product.series}
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-700">
            {product.typeLabel}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {product.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-stone-200 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-600"
            >
              {badge}
            </span>
          ))}
        </div>
        <h3 className="mt-8 font-serif text-3xl text-stone-950">
          {product.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          {product.summary}
        </p>
        <div className="mt-6 rounded-2xl bg-stone-50 px-4 py-4 text-sm leading-7 text-stone-700">
          <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
            Отделка
          </p>
          <p className="mt-2">{product.finish}</p>
        </div>
        <div className="mt-4 rounded-2xl border border-stone-100 px-4 py-4 text-sm leading-7 text-stone-700">
          <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
            Сценарий
          </p>
          <p className="mt-2">{product.segmentLabel}</p>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-stone-100 pt-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
              Цена
            </p>
            <p className="mt-1 text-xl font-medium text-stone-950">
              {product.priceFrom}
            </p>
          </div>
          <span className="text-sm font-medium text-stone-900">Подробнее</span>
        </div>
      </article>
    </LocalizedClientLink>
  )
}
