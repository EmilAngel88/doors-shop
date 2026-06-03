"use client"

import { useRequestSelection } from "@lib/hooks/use-request-selection"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function RequestLink() {
  const { count } = useRequestSelection()

  return (
    <LocalizedClientLink
      href="/request"
      className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-950"
    >
      <span>Заявка</span>
      {count > 0 && (
        <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-stone-950 px-2 py-1 text-xs font-medium text-white">
          {count}
        </span>
      )}
    </LocalizedClientLink>
  )
}
