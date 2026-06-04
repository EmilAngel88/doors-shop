import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ShowcaseProduct } from "@lib/showcase-catalog"
import RequestSelectionButton from "@modules/site/components/request-selection-button"
import Thumbnail from "@modules/products/components/thumbnail"
import { getDoorCatalogFallbackImage } from "@lib/door-shop"

export default function ShowcaseCard({
  product,
}: {
  product: ShowcaseProduct
}) {
  const previewImage = getDoorCatalogFallbackImage({
    handle: product.slug,
    title: product.title,
  })

  return (
    <article className="group flex h-full flex-col rounded-[30px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
      <div className="flex h-full flex-col">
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
        <LocalizedClientLink href={`/catalog/item/${product.slug}`} className="group">
          <div className="mt-5 overflow-hidden rounded-[24px] border border-stone-200 bg-[radial-gradient(circle_at_top,_#faf7f2,_#f1ece3_60%,_#ebe5db_100%)]">
            <Thumbnail
              thumbnail={previewImage}
              size="full"
              className="rounded-none border-0 bg-transparent p-0 shadow-none transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <h3 className="mt-8 font-serif text-3xl text-stone-950 transition-colors group-hover:text-stone-700">
            {product.title}
          </h3>
        </LocalizedClientLink>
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
        <div className="mt-auto pt-6">
          <div className="rounded-[22px] border border-stone-100 bg-stone-50 px-4 py-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
                  Цена
                </p>
                <p className="mt-1 text-xl font-semibold text-stone-950">
                  {product.priceFrom}
                </p>
              </div>
              <LocalizedClientLink
                href={`/catalog/item/${product.slug}`}
                className="text-sm font-medium text-stone-900"
              >
                Подробнее
              </LocalizedClientLink>
            </div>
          </div>
          <div className="mt-4">
            <RequestSelectionButton
              slug={product.slug}
              title={product.title}
              fullWidth
              ctaLabel="В подборку"
            />
          </div>
        </div>
      </div>
    </article>
  )
}
