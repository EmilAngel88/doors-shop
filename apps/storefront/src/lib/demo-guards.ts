const DEMO_KEYWORDS = [
  "shirt",
  "shirts",
  "pants",
  "shorts",
  "sweatshirt",
  "sweatshirts",
  "merch",
  "t-shirt",
  "t shirt",
  "hoodie",
  "cap",
]

export const isDemoCommerceLabel = (value?: string | null) => {
  const normalized = (value || "").toLowerCase().trim()

  return DEMO_KEYWORDS.some((keyword) => normalized.includes(keyword))
}
