export const FACET_QUERY_PREFIX = "facet_"

export type CatalogFacetValue = {
  value: string
  label: string
  count: number
  selected: boolean
}

export type CatalogFacet = {
  key: string
  label: string
  type: "text" | "boolean" | "range"
  values: CatalogFacetValue[]
}

export type CatalogFacetMap = Record<string, string[]>

export const parseFacetSearchParams = (
  searchParams: Record<string, string | string[] | undefined>
) => {
  const facets: CatalogFacetMap = {}

  for (const [key, rawValue] of Object.entries(searchParams)) {
    if (!key.startsWith(FACET_QUERY_PREFIX)) {
      continue
    }

    const facetKey = key.replace(FACET_QUERY_PREFIX, "")
    const items = (Array.isArray(rawValue) ? rawValue.join(",") : rawValue || "")
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean)

    if (items.length) {
      facets[facetKey] = Array.from(new Set(items))
    }
  }

  return facets
}

export const getFacetQueryParams = (facets: CatalogFacetMap) =>
  Object.fromEntries(
    Object.entries(facets)
      .filter(([, values]) => values.length > 0)
      .map(([key, values]) => [`${FACET_QUERY_PREFIX}${key}`, values.join(",")])
  )

export const countSelectedFacetValues = (facets: CatalogFacet[]) =>
  facets.reduce(
    (total, facet) =>
      total + facet.values.filter((value) => value.selected).length,
    0
  )

export const splitCatalogFacets = (facets: CatalogFacet[]) => {
  const primaryKeys = new Set(["price", "manufacturer"])

  return {
    primary: facets.filter((facet) => primaryKeys.has(facet.key)),
    secondary: facets.filter((facet) => !primaryKeys.has(facet.key)),
  }
}

const normalize = (value: unknown) => String(value || "").toLowerCase()

const includesAny = (value: string, patterns: string[]) =>
  patterns.some((pattern) => value.includes(pattern))

export const matchesShowcaseCatalogFilters = (
  product: {
    title: string
    series: string
    summary: string
    finish: string
    useCase: string
    badges: string[]
    segment?: string
  },
  {
    style = "all",
    feature = "all",
    tone = "all",
  }: {
    style?: string
    feature?: string
    tone?: string
  }
) => {
  const text = [
    product.title,
    product.series,
    product.summary,
    product.finish,
    product.useCase,
    product.badges.join(" "),
    product.segment || "",
  ]
    .join(" ")
    .toLowerCase()

  const matchesStyle =
    style === "all" ||
    (style === "modern" && includesAny(text, ["соврем", "modern"])) ||
    (style === "classic" && includesAny(text, ["класс", "classic"])) ||
    (style === "loft" && includesAny(text, ["loft", "studio"]))

  const matchesFeature =
    feature === "all" ||
    (feature === "glass" && includesAny(text, ["стек", "glass"])) ||
    (feature === "mirror" && includesAny(text, ["зерк"])) ||
    (feature === "thermal_break" && includesAny(text, ["термо", "утепл"])) ||
    (feature === "custom_size" && includesAny(text, ["нестандарт", "под заказ"])) ||
    (feature === "sale" && includesAny(text, ["акци", "спец", "хит"]))

  const matchesTone =
    tone === "all" ||
    (tone === "light" &&
      includesAny(text, ["светл", "молоч", "ясень", "слонов", "дуб"])) ||
    (tone === "dark" &&
      includesAny(text, ["графит", "тём", "черн", "сланц"]))

  return matchesStyle && matchesFeature && matchesTone
}
