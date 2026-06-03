"use client"

import {
  normalizeRequestSelection,
  REQUEST_SELECTION_STORAGE_KEY,
  RequestSelectionItem,
} from "@lib/request-selection"
import { useEffect, useState } from "react"

const readSelection = (): RequestSelectionItem[] => {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const raw = window.localStorage.getItem(REQUEST_SELECTION_STORAGE_KEY)

    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as RequestSelectionItem[]

    if (!Array.isArray(parsed)) {
      return []
    }

    return normalizeRequestSelection(parsed)
  } catch {
    return []
  }
}

const writeSelection = (items: RequestSelectionItem[]) => {
  if (typeof window === "undefined") {
    return
  }

  const normalized = normalizeRequestSelection(items)

  window.localStorage.setItem(
    REQUEST_SELECTION_STORAGE_KEY,
    JSON.stringify(normalized)
  )
  window.dispatchEvent(new CustomEvent("request-selection-updated"))
}

export const useRequestSelection = () => {
  const [items, setItems] = useState<RequestSelectionItem[]>([])

  useEffect(() => {
    const sync = () => {
      setItems(readSelection())
    }

    sync()
    window.addEventListener("storage", sync)
    window.addEventListener("request-selection-updated", sync)

    return () => {
      window.removeEventListener("storage", sync)
      window.removeEventListener("request-selection-updated", sync)
    }
  }, [])

  const addItem = (slug: string) => {
    const current = readSelection()

    if (current.some((item) => item.slug === slug)) {
      return
    }

    writeSelection([
      ...current,
      {
        slug,
        addedAt: new Date().toISOString(),
      },
    ])
  }

  const removeItem = (slug: string) => {
    writeSelection(readSelection().filter((item) => item.slug !== slug))
  }

  const clearItems = () => {
    writeSelection([])
  }

  return {
    items,
    count: items.length,
    hasItem: (slug: string) => items.some((item) => item.slug === slug),
    addItem,
    removeItem,
    clearItems,
  }
}
