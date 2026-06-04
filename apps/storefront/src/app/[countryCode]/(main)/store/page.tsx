import { Metadata } from "next"

import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Каталог дверей",
  description: "Каталог дверей, комплектующих и подборок для заказа с замером и монтажом.",
}

type Params = {
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
    branch?: string
    segment?: string
    style?: string
    feature?: string
    tone?: string
  }>
  params: Promise<{
    countryCode: string
  }>
}

export default async function StorePage(props: Params) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const { sortBy, page, branch, segment, style, feature, tone } = searchParams

  return (
    <StoreTemplate
      sortBy={sortBy}
      page={page}
      branch={branch}
      segment={segment}
      style={style}
      feature={feature}
      tone={tone}
      countryCode={params.countryCode}
    />
  )
}
