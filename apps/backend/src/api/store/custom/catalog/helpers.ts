type CatalogMetadata = Record<string, unknown>

export type CatalogSourceProduct = {
  id: string
  title?: string | null
  handle?: string | null
  metadata?: CatalogMetadata | null
  collection?: {
    id?: string | null
    title?: string | null
    handle?: string | null
  } | null
  categories?:
    | ({
        id?: string | null
        name?: string | null
        handle?: string | null
      } | null)[]
    | null
  status?: string | null
  variants?: {
    calculated_price?: {
      calculated_amount?: number | null
    } | null
  }[] | null
}

type FacetType = "text" | "boolean" | "range"

type FacetDefinition = {
  key: string
  label: string
  type: FacetType
  aliases?: string[]
}

export type CatalogFacetValue = {
  value: string
  label: string
  count: number
  selected: boolean
}

export type CatalogFacet = {
  key: string
  label: string
  type: FacetType
  values: CatalogFacetValue[]
}

export type CatalogFacetResponse = {
  matching_ids: string[]
  count: number
  facets: CatalogFacet[]
}

const BOOLEAN_TRUE_VALUES = new Set(["1", "true", "yes", "да"])
const BOOLEAN_FALSE_VALUES = new Set(["0", "false", "no", "нет"])

const FACET_DEFINITIONS: FacetDefinition[] = [
  { key: "price", label: "Цена", type: "range" },
  { key: "manufacturer", label: "Бренд", type: "text", aliases: ["manufacturer", "brand", "factory"] },
  { key: "collection", label: "Коллекция", type: "text", aliases: ["collection", "series"] },
  { key: "style", label: "Стиль", type: "text", aliases: ["style"] },
  { key: "color", label: "Цвет", type: "text", aliases: ["color", "shade"] },
  { key: "coating", label: "Покрытие", type: "text", aliases: ["coating", "cover", "finish"] },
  { key: "glass", label: "Остекление", type: "boolean", aliases: ["glass", "glazing"] },
  { key: "mirror", label: "Зеркало", type: "boolean", aliases: ["mirror"] },
  { key: "thermal_break", label: "Терморазрыв", type: "boolean", aliases: ["thermal_break", "termobreak"] },
  { key: "custom_size", label: "Под заказ", type: "boolean", aliases: ["custom_size", "made_to_measure", "nonstandard"] },
  { key: "sale", label: "Акция", type: "boolean", aliases: ["sale", "promo", "hit", "best_seller"] },
]

const PRICE_BUCKETS = [
  {
    value: "0-30000",
    label: "До 30 000 ₽",
    match: (price: number) => price < 30000,
  },
  {
    value: "30000-60000",
    label: "30 000-60 000 ₽",
    match: (price: number) => price >= 30000 && price < 60000,
  },
  {
    value: "60000-90000",
    label: "60 000-90 000 ₽",
    match: (price: number) => price >= 60000 && price < 90000,
  },
  {
    value: "90000-plus",
    label: "90 000 ₽ и выше",
    match: (price: number) => price >= 90000,
  },
] as const

const normalizeText = (value: unknown) =>
  String(value ?? "").trim().replace(/\s+/g, " ")

const normalizeToken = (value: unknown) => normalizeText(value).toLowerCase()

const isTruthy = (value: unknown) => {
  if (typeof value === "boolean") {
    return value
  }

  if (typeof value === "number") {
    return value > 0
  }

  const normalized = normalizeToken(value)

  if (!normalized) {
    return false
  }

  if (BOOLEAN_TRUE_VALUES.has(normalized)) {
    return true
  }

  if (BOOLEAN_FALSE_VALUES.has(normalized)) {
    return false
  }

  return false
}

const getMetadataValue = (metadata: CatalogMetadata, aliases: string[]) => {
  for (const alias of aliases) {
    const value = normalizeText(metadata[alias])

    if (value) {
      return value
    }
  }

  return null
}

const getBooleanValue = (metadata: CatalogMetadata, aliases: string[]) => {
  for (const alias of aliases) {
    const value = metadata[alias]

    if (value === undefined || value === null || value === "") {
      continue
    }

    if (isTruthy(value)) {
      return true
    }
  }

  return false
}

const toBranchToken = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]+/gi, "-")
    .replace(/^-+|-+$/g, "")

const getBranchValue = (product: CatalogSourceProduct) => {
  const metadata = (product.metadata ?? {}) as CatalogMetadata
  const manufacturer = getMetadataValue(metadata, ["manufacturer", "brand", "factory"])

  return product.collection?.handle || (manufacturer ? toBranchToken(manufacturer) : null)
}

const getMinPrice = (product: CatalogSourceProduct) => {
  const amounts =
    product.variants
      ?.map((variant) => variant?.calculated_price?.calculated_amount ?? null)
      .filter((value): value is number => typeof value === "number" && value > 0) || []

  if (!amounts.length) {
    return null
  }

  return Math.min(...amounts)
}

const getPriceBucket = (product: CatalogSourceProduct) => {
  const minPrice = getMinPrice(product)

  if (minPrice === null) {
    return null
  }

  return PRICE_BUCKETS.find((bucket) => bucket.match(minPrice)) || null
}

const getFacetEntries = (product: CatalogSourceProduct) => {
  const metadata = (product.metadata ?? {}) as CatalogMetadata
  const values = new Map<string, { value: string; label: string }[]>()

  for (const facet of FACET_DEFINITIONS) {
    if (facet.key === "price") {
      const bucket = getPriceBucket(product)

      if (bucket) {
        values.set(facet.key, [{ value: bucket.value, label: bucket.label }])
      }
      continue
    }

    if (facet.type === "boolean") {
      if (getBooleanValue(metadata, facet.aliases || [])) {
        values.set(facet.key, [{ value: "yes", label: facet.label }])
      }
      continue
    }

    let label: string | null = null

    if (facet.key === "collection") {
      label =
        getMetadataValue(metadata, facet.aliases || []) ||
        normalizeText(product.collection?.title)
    } else {
      label = getMetadataValue(metadata, facet.aliases || [])
    }

    if (!label) {
      continue
    }

    const value = normalizeToken(label)

    if (!value || BOOLEAN_FALSE_VALUES.has(value)) {
      continue
    }

    values.set(facet.key, [{ value, label }])
  }

  return values
}

const formatFallbackLabel = (value: string) =>
  value
    .split(/[\s/-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

const getFacetValueLabel = (
  facet: FacetDefinition,
  value: string,
  preparedProducts: {
    facetEntries: Map<string, { value: string; label: string }[]>
  }[]
) => {
  if (facet.type === "range") {
    return PRICE_BUCKETS.find((bucket) => bucket.value === value)?.label || value
  }

  if (facet.type === "boolean") {
    return facet.label
  }

  for (const item of preparedProducts) {
    const entry = (item.facetEntries.get(facet.key) || []).find(
      (facetEntry) => facetEntry.value === value
    )

    if (entry?.label) {
      return entry.label
    }
  }

  return formatFallbackLabel(value)
}

const matchesFacetFilters = (
  facetEntries: Map<string, { value: string; label: string }[]>,
  activeFacets: Record<string, string[]>,
  skipFacetKey?: string
) => {
  for (const [facetKey, selectedValues] of Object.entries(activeFacets)) {
    if (!selectedValues.length || facetKey === skipFacetKey) {
      continue
    }

    const productValues = facetEntries.get(facetKey)?.map((entry) => entry.value) || []

    if (!selectedValues.some((value) => productValues.includes(value))) {
      return false
    }
  }

  return true
}

export const parseFacetFilters = (query: Record<string, unknown>) => {
  const activeFacets: Record<string, string[]> = {}

  for (const [key, rawValue] of Object.entries(query)) {
    if (!key.startsWith("facet_")) {
      continue
    }

    const facetKey = key.replace(/^facet_/, "")
    const value = Array.isArray(rawValue) ? rawValue.join(",") : String(rawValue || "")
    const items = value
      .split(",")
      .map((item) => normalizeToken(item))
      .filter(Boolean)

    if (items.length) {
      activeFacets[facetKey] = Array.from(new Set(items))
    }
  }

  return activeFacets
}

export const buildCatalogFacetResponse = ({
  products,
  branch,
  activeFacets,
}: {
  products: CatalogSourceProduct[]
  branch?: string
  activeFacets: Record<string, string[]>
}): CatalogFacetResponse => {
  const normalizedBranch = branch ? normalizeToken(branch) : null

  const preparedProducts = products
    .filter((product) => normalizeToken(product.status || "published") === "published")
    .map((product) => ({
      product,
      branch: getBranchValue(product),
      facetEntries: getFacetEntries(product),
    }))
    .filter((item) => {
      if (!normalizedBranch || normalizedBranch === "all") {
        return true
      }

      return normalizeToken(item.branch) === normalizedBranch
    })

  const matchingProducts = preparedProducts.filter((item) =>
    matchesFacetFilters(item.facetEntries, activeFacets)
  )

  const facets = FACET_DEFINITIONS.map((facet) => {
    const counts = new Map<string, { label: string; count: number }>()

    for (const item of preparedProducts) {
      if (!matchesFacetFilters(item.facetEntries, activeFacets, facet.key)) {
        continue
      }

      for (const entry of item.facetEntries.get(facet.key) || []) {
        const current = counts.get(entry.value)

        counts.set(entry.value, {
          label: entry.label,
          count: current ? current.count + 1 : 1,
        })
      }
    }

    for (const value of activeFacets[facet.key] || []) {
      if (!counts.has(value)) {
        counts.set(value, {
          label: getFacetValueLabel(facet, value, preparedProducts),
          count: 0,
        })
      }
    }

    return {
      key: facet.key,
      label: facet.label,
      type: facet.type,
      values: Array.from(counts.entries())
        .map(([value, data]) => ({
          value,
          label: data.label,
          count: data.count,
          selected: (activeFacets[facet.key] || []).includes(value),
        }))
        .sort((left, right) => {
          if (left.selected !== right.selected) {
            return left.selected ? -1 : 1
          }

          if (right.count !== left.count) {
            return right.count - left.count
          }

          return left.label.localeCompare(right.label, "ru")
        }),
    }
  }).filter((facet) => facet.values.length > 0)

  return {
    matching_ids: matchingProducts.map((item) => item.product.id),
    count: matchingProducts.length,
    facets,
  }
}
