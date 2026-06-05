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
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.05fr_0.75fr] xl:items-start xl:gap-8">
          <div className="order-2 flex w-full flex-col gap-y-5 xl:order-1 xl:sticky xl:top-32 xl:gap-y-6">
            <ProductInfo product={product} />
            <ProductTabs product={product} />
          </div>
          <div className="order-1 block w-full xl:order-2">
            <ImageGallery images={galleryImages} />
          </div>
          <div className="order-3 flex w-full flex-col gap-y-5 xl:sticky xl:top-32 xl:gap-y-8">
            <div className="door-card overflow-hidden rounded-[24px] sm:rounded-[30px]">
              <div className="border-b border-[var(--door-line)] bg-[linear-gradient(180deg,_#fcf5ec_0%,_#f1e1cf_100%)] px-5 py-5 sm:px-6 sm:py-6">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
                  Заказ и комплектация
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight text-stone-950 sm:text-3xl">
                  Подтвердим состав, смету и монтаж до финального оформления
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-600 sm:leading-7">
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
                        className="door-chip rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em]"
                      >
                        {signal}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="px-5 py-5 sm:px-6 sm:py-6">
                <div className="door-card-muted rounded-[20px] px-4 py-4 sm:rounded-[24px] sm:px-5 sm:py-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--door-muted)]">
                    Что обычно входит в расчёт
                  </p>
                  <div className="mt-4 grid gap-2.5 sm:gap-3">
                    {estimateItems.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl bg-white/85 px-4 py-3 text-sm leading-6 text-stone-700"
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
                <div className="mt-5 grid gap-2.5 sm:mt-6 sm:gap-3">
                  {trustItems.map((item) => (
                    <div
                      key={item.title}
                      className="door-card-muted rounded-2xl px-4 py-4"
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
                <div className="door-dark-panel mt-5 rounded-[20px] px-4 py-4 text-white sm:mt-6 sm:rounded-[24px] sm:px-5 sm:py-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-200">
                    Если сомневаетесь в размере
                  </p>
                  <p className="mt-3 text-sm leading-6 text-stone-100 sm:leading-7">
                    Оставьте заявку на подбор или замер. Менеджер поможет
                    проверить проём, открывание, доборы и монтаж ещё до
                    подтверждения заказа.
                  </p>
                </div>
              </div>
            </div>
            <div className="door-card rounded-[24px] p-5 sm:rounded-[30px] sm:p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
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
      <div className="content-container my-12 sm:my-16">
        <div className="door-dark-panel grid gap-6 rounded-[28px] px-5 py-6 text-white sm:rounded-[36px] sm:px-8 sm:py-10 lg:grid-cols-[1fr_0.95fr] lg:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              Перед оформлением заказа
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              Закажите замер и консультацию по установке, если дверь нужна под
              нестандартный проём.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-300 sm:mt-5 sm:leading-7">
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
        className="content-container my-12 small:my-20"
        data-testid="related-products-container"
      >
        <h2 className="mb-6 font-serif text-3xl text-stone-950 sm:mb-8">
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
