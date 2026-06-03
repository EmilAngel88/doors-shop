import { SHOWCASE_PRODUCTS } from "./showcase-catalog"

export const REQUEST_SELECTION_STORAGE_KEY = "imperiya-door-request-selection"

export type RequestSelectionItem = {
  slug: string
  addedAt: string
}

export const getRequestSelectionProduct = (slug: string) =>
  SHOWCASE_PRODUCTS.find((product) => product.slug === slug) ?? null

export const normalizeRequestSelection = (items: RequestSelectionItem[]) => {
  const seen = new Set<string>()

  return items.filter((item) => {
    if (seen.has(item.slug) || !getRequestSelectionProduct(item.slug)) {
      return false
    }

    seen.add(item.slug)
    return true
  })
}
