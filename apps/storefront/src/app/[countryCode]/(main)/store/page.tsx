import { Metadata } from "next"

import { parseFacetSearchParams } from "@lib/catalog-filters"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Каталог дверей",
  description: "Каталог дверей, комплектующих и подборок для заказа с замером и монтажом.",
}

type Params = {
  searchParams: Promise<Record<string, string | string[] | undefined> & {
    sortBy?: SortOptions
    page?: string
    branch?: string
    segment?: string
  }>
  params: Promise<{
    countryCode: string
  }>
}

export default async function StorePage(props: Params) {
  const params = await props.params
  const searchParams = await props.searchParams
  const { sortBy, page, branch, segment } = searchParams
  const selectedFacets = parseFacetSearchParams(searchParams)

  return (
    <StoreTemplate
      sortBy={sortBy}
      page={page}
      branch={branch}
      segment={segment}
      selectedFacets={selectedFacets}
      countryCode={params.countryCode}
    />
  )
}
