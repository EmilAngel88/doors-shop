"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"
import { SHOWCASE_SEGMENTS } from "@lib/showcase-catalog"
import {
  FEATURE_FILTERS,
  STYLE_FILTERS,
  TONE_FILTERS,
} from "@lib/catalog-filters"

import FilterRadioGroup from "@modules/common/components/filter-radio-group"
import SortProducts, { SortOptions } from "./sort-products"

type RefinementListProps = {
  sortBy: SortOptions
  branch?: string
  segment?: string
  style?: string
  feature?: string
  tone?: string
  search?: boolean
  'data-testid'?: string
}

const branchOptions = [
  { value: "all", label: "Все направления" },
  { value: "ferroni", label: "Ferroni" },
  { value: "moi-dveri", label: "Мои Двери" },
]

const RefinementList = ({
  sortBy,
  branch,
  segment,
  style,
  feature,
  tone,
  'data-testid': dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const setQueryParams = (name: string, value: string) => {
    const params = new URLSearchParams(createQueryString(name, value))
    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  const setBranch = (value: string) => {
    const params = new URLSearchParams(searchParams)

    if (value === "all") {
      params.delete("branch")
    } else {
      params.set("branch", value)
    }

    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  const setSegment = (value: string) => {
    const params = new URLSearchParams(searchParams)

    if (value === "all") {
      params.delete("segment")
    } else {
      params.set("segment", value)
    }

    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  const setSimpleFilter = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams)

    if (value === "all") {
      params.delete(name)
    } else {
      params.set(name, value)
    }

    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex small:flex-col gap-12 py-4 mb-8 small:px-0 pl-6 small:min-w-[250px] small:ml-[1.675rem]">
      <FilterRadioGroup
        title="Направление"
        items={branchOptions}
        value={branch || "all"}
        handleChange={setBranch}
      />
      <FilterRadioGroup
        title="Сценарий"
        items={[...SHOWCASE_SEGMENTS]}
        value={segment || "all"}
        handleChange={setSegment}
      />
      <FilterRadioGroup
        title="Стиль"
        items={[...STYLE_FILTERS]}
        value={style || "all"}
        handleChange={(value) => setSimpleFilter("style", value)}
      />
      <FilterRadioGroup
        title="Особенность"
        items={[...FEATURE_FILTERS]}
        value={feature || "all"}
        handleChange={(value) => setSimpleFilter("feature", value)}
      />
      <FilterRadioGroup
        title="Оттенок"
        items={[...TONE_FILTERS]}
        value={tone || "all"}
        handleChange={(value) => setSimpleFilter("tone", value)}
      />
      <SortProducts sortBy={sortBy} setQueryParams={setQueryParams} data-testid={dataTestId} />
    </div>
  )
}

export default RefinementList
