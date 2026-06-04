"use client"

import { Button } from "@modules/common/components/ui"
import { useRequestSelection } from "@lib/hooks/use-request-selection"

export default function RequestSelectionButton({
  slug,
  title,
  fullWidth = false,
  ctaLabel,
}: {
  slug: string
  title: string
  fullWidth?: boolean
  ctaLabel?: string
}) {
  const { hasItem, addItem, removeItem } = useRequestSelection()
  const selected = hasItem(slug)

  return (
    <Button
      type="button"
      variant={selected ? "secondary" : "primary"}
      size="medium"
      className={[
        "rounded-full",
        selected
          ? "border-stone-300 text-stone-900 hover:bg-stone-100"
          : "bg-stone-950 text-white hover:bg-stone-800",
        fullWidth ? "w-full" : "",
      ].join(" ")}
      onClick={() => {
        if (selected) {
          removeItem(slug)
          return
        }

        addItem(slug)
      }}
      data-testid={`request-selection-${slug}`}
    >
      {selected ? "Убрать из заявки" : ctaLabel || `В заявку: ${title}`}
    </Button>
  )
}
