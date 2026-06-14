import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { buildCatalogFacetResponse, parseFacetFilters } from "./helpers"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const { data: products } = await query.graph({
    entity: "product",
    fields: [
      "id",
      "title",
      "handle",
      "status",
      "metadata",
      "collection.id",
      "collection.title",
      "collection.handle",
      "categories.id",
      "categories.name",
      "categories.handle",
    ],
  })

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
