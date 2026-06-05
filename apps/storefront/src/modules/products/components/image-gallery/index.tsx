 "use client"

import { HttpTypes } from "@medusajs/types"
import { Container } from "@modules/common/components/ui"
import Image from "next/image"
import { useMemo, useState } from "react"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const galleryImages = useMemo(
    () => images.filter((image) => Boolean(image.url)),
    [images]
  )
  const [activeIndex, setActiveIndex] = useState(0)

  const activeImage = galleryImages[activeIndex] ?? galleryImages[0]

  if (!activeImage) {
    return null
  }

  return (
    <div className="grid gap-3 sm:gap-4 lg:grid-cols-[92px_1fr]">
      {galleryImages.length > 1 && (
        <div className="order-2 flex gap-2 overflow-x-auto pb-1 lg:order-1 lg:flex-col lg:gap-3 lg:overflow-visible">
          {galleryImages.map((image, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={image.id || `${image.url}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={[
                  "relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-[16px] border bg-stone-50 transition-all sm:w-20 sm:rounded-[20px]",
                  isActive
                    ? "border-stone-950 shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
                    : "border-stone-200 hover:border-stone-400",
                ].join(" ")}
                aria-label={`Открыть изображение ${index + 1}`}
              >
                <Image
                  src={image.url!}
                  alt={`Миниатюра ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            )
          })}
        </div>
      )}
      <div className="order-1 lg:order-2">
        <Container className="relative aspect-[7/8] w-full overflow-hidden rounded-[24px] border border-stone-200 bg-[radial-gradient(circle_at_top,_#faf7f2,_#f1ece3_60%,_#ebe5db_100%)] p-0 shadow-[0_24px_56px_rgba(15,23,42,0.08)] sm:rounded-[32px] sm:shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
          <div className="absolute left-4 top-4 z-[1] rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-stone-500 shadow-[0_8px_24px_rgba(15,23,42,0.08)] sm:left-5 sm:top-5 sm:text-[11px] sm:tracking-[0.22em]">
            Фото модели
          </div>
          <Image
            src={activeImage.url!}
            priority
            className="absolute inset-0"
            alt="Изображение товара"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 720px"
            style={{
              objectFit: "cover",
            }}
          />
        </Container>
        {galleryImages.length > 1 && (
          <p className="mt-4 text-center text-xs uppercase tracking-[0.22em] text-stone-400">
            {activeIndex + 1} / {galleryImages.length}
          </p>
        )}
      </div>
    </div>
  )
}

export default ImageGallery
