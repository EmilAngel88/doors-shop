import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import {
  buildCatalogFacetResponse,
  parseFacetFilters,
  type CatalogSourceProduct,
} from "./helpers"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const countryCode =
    typeof req.query?.countryCode === "string" ? req.query.countryCode : "ru"

  const { data: regions } = await query.graph({
    entity: "region",
    fields: ["id", "countries.iso_2"],
  })

  const region =
    regions.find((item) =>
      item.countries?.some((country) => country?.iso_2 === countryCode)
    ) || regions[0]

  if (!region?.id) {
    return res.status(200).json({
      matching_ids: [],
      count: 0,
      facets: [],
    })
  }

  const protocol =
    (req.headers["x-forwarded-proto"] as string | undefined) ||
    req.protocol ||
    "http"
  const host = req.headers.host
  const publishableKey = req.headers["x-publishable-api-key"] as string | undefined

  if (!host || !publishableKey) {
    return res.status(400).json({
      type: "invalid_request",
      message: "Missing host or publishable API key for catalog facet request.",
    })
  }

  const productsResponse = await fetch(
    `${protocol}://${host}/store/products?limit=100&region_id=${region.id}&fields=*variants.calculated_price,+metadata,*collection,*categories`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-publishable-api-key": publishableKey,
      },
    }
  )

  if (!productsResponse.ok) {
    const message = await productsResponse.text()

    return res.status(productsResponse.status).json({
      type: "catalog_facet_fetch_error",
      message,
    })
  }

  const { products } = (await productsResponse.json()) as {
    products: CatalogSourceProduct[]
  }

  const activeFacets = parseFacetFilters(
    (req.query ?? {}) as Record<string, unknown>
  )

  const response = buildCatalogFacetResponse({
    products,
    branch: typeof req.query?.branch === "string" ? req.query.branch : undefined,
    activeFacets,
  })

  res.status(200).json(response)
}
