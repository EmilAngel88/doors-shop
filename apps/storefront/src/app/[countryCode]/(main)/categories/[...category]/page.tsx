import { Metadata } from "next"
import { notFound } from "next/navigation"

import { getCategoryByHandle, listCategories } from "@lib/data/categories"
import { listRegions } from "@lib/data/regions"
import { HttpTypes, StoreRegion } from "@medusajs/types"
import CategoryTemplate from "@modules/categories/templates"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { isDemoCommerceLabel } from "@lib/demo-guards"
import { getStorefrontCountryCodes } from "@lib/storefront-country"

type Props = {
  params: Promise<{ category: string[]; countryCode: string }>
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
  }>
}

export async function generateStaticParams() {
  const product_categories = await listCategories()

  if (!product_categories) {
    return []
  }

  const countryCodes = await listRegions().then((regions: StoreRegion[]) =>
    getStorefrontCountryCodes(
      regions?.map((r) => r.countries?.map((c) => c.iso_2)).flat() || []
    )
  )

  const categoryHandles = product_categories
    .filter(
      (category: HttpTypes.StoreProductCategory) =>
        !isDemoCommerceLabel(category.name) &&
        !isDemoCommerceLabel(category.handle)
    )
    .map((category: HttpTypes.StoreProductCategory) => category.handle)

  const staticParams = countryCodes
    ?.map((countryCode: string | undefined) =>
      categoryHandles.map((handle: string) => ({
        countryCode,
        category: [handle],
      }))
    )
    .flat()

  return staticParams
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  try {
    const productCategory = await getCategoryByHandle(params.category)

    if (
      !productCategory ||
      isDemoCommerceLabel(productCategory.name) ||
      isDemoCommerceLabel(productCategory.handle)
    ) {
      notFound()
    }

    const title = productCategory.name + " | Империя Дверей"

    const description =
      productCategory.description ??
      `Раздел ${productCategory.name}. Подбор дверей, комплектующих и консультация по установке.`

    return {
      title,
      description,
      alternates: {
        canonical: `${params.category.join("/")}`,
      },
    }
  } catch {
    notFound()
  }
}

export default async function CategoryPage(props: Props) {
  const searchParams = await props.searchParams
  const params = await props.params
  const { sortBy, page } = searchParams

  const productCategory = await getCategoryByHandle(params.category)

  if (!productCategory) {
    notFound()
  }

  if (
    isDemoCommerceLabel(productCategory.name) ||
    isDemoCommerceLabel(productCategory.handle)
  ) {
    notFound()
  }

  return (
    <CategoryTemplate
      category={productCategory}
      sortBy={sortBy}
      page={page}
      countryCode={params.countryCode}
    />
  )
}
