const normalize = (value?: string | null) => value?.toLowerCase() ?? ""

export const STOREFRONT_PUBLIC_COUNTRY =
  process.env.NEXT_PUBLIC_STOREFRONT_COUNTRY || "ru"

export const DEFAULT_REGION_COUNTRY =
  process.env.NEXT_PUBLIC_DEFAULT_REGION || "dk"

export const resolveCountryLookupCode = (countryCode?: string | null) => {
  const normalized = normalize(countryCode)

  if (!normalized) {
    return DEFAULT_REGION_COUNTRY
  }

  if (normalized === STOREFRONT_PUBLIC_COUNTRY) {
    return DEFAULT_REGION_COUNTRY
  }

  return normalized
}

export const canonicalizeCountryCode = (countryCode?: string | null) => {
  const normalized = normalize(countryCode)

  if (!normalized) {
    return STOREFRONT_PUBLIC_COUNTRY
  }

  if (
    normalized === DEFAULT_REGION_COUNTRY ||
    normalized === STOREFRONT_PUBLIC_COUNTRY
  ) {
    return STOREFRONT_PUBLIC_COUNTRY
  }

  return normalized
}

export const getStorefrontCountryCodes = (countryCodes: (string | undefined)[]) => {
  const uniqueCodes = new Set<string>()

  countryCodes
    .filter((code): code is string => Boolean(code))
    .forEach((code) => {
      uniqueCodes.add(canonicalizeCountryCode(code))
    })

  if (!uniqueCodes.size) {
    uniqueCodes.add(STOREFRONT_PUBLIC_COUNTRY)
  }

  return Array.from(uniqueCodes)
}
