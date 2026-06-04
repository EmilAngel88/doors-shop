import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LeadForm from "@modules/site/components/lead-form"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"
import { getProductImageSet } from "@lib/door-shop"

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
            <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Покупка и комплектование
              </p>
              <div className="mt-5">
                <ProductOnboardingCta />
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
            </div>
            <LeadForm
              type="consultation"
              compact
              title="Нужна комплектация под ваш проём?"
              description="Оставьте контакты. Поможем подобрать размер, открывание, коробку и фурнитуру."
            />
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
