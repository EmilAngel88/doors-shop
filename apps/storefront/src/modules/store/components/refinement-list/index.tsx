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
    <aside className="mb-8 px-6 small:sticky small:top-28 small:mb-0 small:min-w-[290px] small:max-w-[290px] small:self-start small:px-0">
      <div className="rounded-[30px] border border-[var(--door-line)] bg-[linear-gradient(180deg,_rgba(255,250,244,0.98)_0%,_rgba(246,234,218,0.94)_100%)] p-5 shadow-[0_24px_60px_rgba(57,35,23,0.08)]">
        <div className="mb-5 border-b border-[var(--door-line)] pb-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--door-muted)]">
            Фильтры каталога
          </p>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Сузьте подбор по бренду, сценарию, стилю и особенностям двери.
          </p>
        </div>
        <div className="flex flex-col gap-4">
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
          <SortProducts
            sortBy={sortBy}
            setQueryParams={setQueryParams}
            data-testid={dataTestId}
          />
        </div>
      </div>
    </aside>
  )
}

export default RefinementList
