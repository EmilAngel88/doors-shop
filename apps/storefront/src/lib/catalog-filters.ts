import { HttpTypes } from "@medusajs/types"

export const STYLE_FILTERS = [
  { value: "all", label: "Все стили" },
  { value: "modern", label: "Современные" },
  { value: "classic", label: "Классика" },
  { value: "loft", label: "Loft / Studio" },
] as const

export const FEATURE_FILTERS = [
  { value: "all", label: "Все особенности" },
  { value: "glass", label: "Со стеклом" },
  { value: "mirror", label: "С зеркалом" },
  { value: "thermal_break", label: "С терморазрывом" },
  { value: "custom_size", label: "Под заказ" },
  { value: "sale", label: "Акция / спецсерия" },
] as const

export const TONE_FILTERS = [
  { value: "all", label: "Все оттенки" },
  { value: "light", label: "Светлые" },
  { value: "dark", label: "Тёмные" },
] as const

export type CatalogStyleFilter = (typeof STYLE_FILTERS)[number]["value"]
export type CatalogFeatureFilter = (typeof FEATURE_FILTERS)[number]["value"]
export type CatalogToneFilter = (typeof TONE_FILTERS)[number]["value"]

const normalize = (value: unknown) => String(value || "").toLowerCase()

const includesAny = (value: string, patterns: string[]) =>
  patterns.some((pattern) => value.includes(pattern))

const isTruthyMetadata = (value: unknown) => {
  if (typeof value === "boolean") {
    return value
  }

  const normalized = normalize(value)

  return ["да", "true", "1", "yes"].includes(normalized)
}

const getMetadata = (product: HttpTypes.StoreProduct) =>
  (product.metadata || {}) as Record<string, unknown>

export const matchesLiveCatalogFilters = (
  product: HttpTypes.StoreProduct,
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
  const metadata = getMetadata(product)
  const styleValue = normalize(metadata.style)
  const colorValue = normalize(metadata.color)
  const coatingValue = normalize(metadata.coating)
  const textValue = [styleValue, colorValue, coatingValue].join(" ")

  const matchesStyle =
    style === "all" ||
    (style === "modern" && includesAny(styleValue, ["соврем", "modern"])) ||
    (style === "classic" &&
      includesAny(styleValue, ["класс", "classic", "неокласс"])) ||
    (style === "loft" && includesAny(styleValue, ["loft", "studio", "студи"]))

  const matchesFeature =
    feature === "all" ||
    (feature === "glass" && !["нет", ""].includes(normalize(metadata.glass))) ||
    (feature === "mirror" && isTruthyMetadata(metadata.mirror)) ||
    (feature === "thermal_break" && isTruthyMetadata(metadata.thermal_break)) ||
    (feature === "custom_size" &&
      (isTruthyMetadata(metadata.custom_size) ||
        isTruthyMetadata(metadata.made_to_measure))) ||
    (feature === "sale" &&
      (isTruthyMetadata(metadata.sale) ||
        isTruthyMetadata(metadata.promo) ||
        isTruthyMetadata(metadata.hit)))

  const matchesTone =
    tone === "all" ||
    (tone === "light" &&
      includesAny(textValue, [
        "светл",
        "ясень",
        "слонов",
        "молоч",
        "дуб",
        "беж",
      ])) ||
    (tone === "dark" &&
      includesAny(textValue, [
        "графит",
        "тём",
        "черн",
        "сланц",
        "dark",
      ]))

  return matchesStyle && matchesFeature && matchesTone
}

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
