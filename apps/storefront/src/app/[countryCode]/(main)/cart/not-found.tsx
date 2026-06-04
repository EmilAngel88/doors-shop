import { Metadata } from "next"

import InteractiveLink from "@modules/common/components/interactive-link"

export const metadata: Metadata = {
  title: "404",
  description: "Корзина не найдена",
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
      <h1 className="text-2xl-semi text-ui-fg-base">Корзина не найдена</h1>
      <p className="text-small-regular text-ui-fg-base">
        Корзина, которую вы пытались открыть, не существует. Очистите cookie и
        попробуйте снова.
      </p>
      <InteractiveLink href="/">Перейти на главную</InteractiveLink>
    </div>
  )
}
