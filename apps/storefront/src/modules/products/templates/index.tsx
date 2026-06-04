import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LeadForm from "@modules/site/components/lead-form"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"
import {
  COMMERCIAL_PROMISES,
  getProductEstimateItems,
  getProductImageSet,
  getProductScenarioLabel,
  getProductSignals,
} from "@lib/door-shop"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  const galleryImages = images.length ? images : getProductImageSet(product)
  const scenarioLabel = getProductScenarioLabel(product)
  const productSignals = getProductSignals(product).slice(0, 4)
  const estimateItems = getProductEstimateItems(product).slice(0, 3)
  const trustItems = COMMERCIAL_PROMISES.slice(0, 3)

  return (
    <>
      <div className="content-container py-8" data-testid="product-container">
        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.05fr_0.75fr] xl:items-start">
          <div className="flex w-full flex-col gap-y-6 xl:sticky xl:top-32">
            <ProductInfo product={product} />
            <ProductTabs product={product} />
          </div>
          <div className="block w-full">
            <ImageGallery images={galleryImages} />
          </div>
          <div className="flex w-full flex-col gap-y-8 xl:sticky xl:top-32">
            <div className="overflow-hidden rounded-[30px] border border-stone-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
              <div className="border-b border-stone-200 bg-[linear-gradient(180deg,_#faf7f2_0%,_#f5efe6_100%)] px-6 py-6">
                <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                  Заказ и комплектация
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-stone-950">
                  Подтвердим состав, смету и монтаж до финального оформления
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Эта модель подходит для сценария:{" "}
                  <span className="font-medium text-stone-900">
                    {scenarioLabel}
                  </span>
                  .
                </p>
                {!!productSignals.length && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {productSignals.map((signal) => (
                      <span
                        key={signal}
                        className="rounded-full bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-700 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"
                      >
                        {signal}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="px-6 py-6">
                <div className="rounded-[24px] border border-stone-200 bg-stone-50 px-5 py-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
                    Что обычно входит в расчёт
                  </p>
                  <div className="mt-4 grid gap-3">
                    {estimateItems.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-stone-700"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <Suspense
                    fallback={
                      <ProductActions
                        disabled={true}
                        product={product}
                        region={region}
                      />
                    }
                  >
                    <ProductActionsWrapper id={product.id} region={region} />
                  </Suspense>
                </div>
                <div className="mt-6 grid gap-3">
                  {trustItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-stone-100 px-4 py-4"
                    >
                      <p className="text-sm font-medium text-stone-900">
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-[24px] bg-stone-950 px-5 py-5 text-white">
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-300">
                    Если сомневаетесь в размере
                  </p>
                  <p className="mt-3 text-sm leading-7 text-stone-100">
                    Оставьте заявку на подбор или замер. Менеджер поможет
                    проверить проём, открывание, доборы и монтаж ещё до
                    подтверждения заказа.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[30px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Быстрый вопрос по модели
              </p>
              <div className="mt-5">
                <Suspense
                  fallback={
                    <div className="h-32 animate-pulse rounded-[24px] bg-stone-100" />
                  }
                >
                  <LeadForm
                    type="consultation"
                    compact
                    title="Нужна комплектация под ваш проём?"
                    description="Оставьте контакты. Поможем подобрать размер, открывание, коробку и фурнитуру."
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-container my-16">
        <div className="grid gap-8 rounded-[36px] bg-[linear-gradient(180deg,_#1c1917_0%,_#292524_100%)] px-8 py-10 text-white lg:grid-cols-[1fr_0.95fr] lg:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              Перед оформлением заказа
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight">
              Закажите замер и консультацию по установке, если дверь нужна под
              нестандартный проём.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-300">
              Для дверей важны не только цена и внешний вид. На итоговую
              комплектацию влияют размер проёма, тип стены, доборы, наличники,
              фурнитура и направление открывания.
            </p>
          </div>
          <LeadForm
            type="measurement"
            title="Запросить замер"
            description="Подтвердим время выезда и подготовим рекомендации по комплектации."
          />
        </div>
      </div>
      <div
        className="content-container my-16 small:my-24"
        data-testid="related-products-container"
      >
        <h2 className="mb-8 font-serif text-3xl text-stone-950">
          Похожие модели
        </h2>
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
