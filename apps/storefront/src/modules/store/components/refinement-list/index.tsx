"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useState } from "react"
import { SHOWCASE_SEGMENTS } from "@lib/showcase-catalog"
import type { CatalogFacet, CatalogFacetMap } from "@lib/catalog-filters"
import { FACET_QUERY_PREFIX } from "@lib/catalog-filters"

import FilterRadioGroup from "@modules/common/components/filter-radio-group"
import SortProducts, { SortOptions } from "./sort-products"
import LeadForm from "@modules/site/components/lead-form"

type RefinementListProps = {
  sortBy: SortOptions
  branch?: string
  segment?: string
  facets?: CatalogFacet[]
  selectedFacets?: CatalogFacetMap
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
  facets = [],
  selectedFacets = {},
  'data-testid': dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const hasFacetMode =
    facets.length > 0 || Object.keys(selectedFacets).length > 0

  const activeFilterCount =
    Object.values(selectedFacets).reduce((total, values) => total + values.length, 0) +
    (branch && branch !== "all" ? 1 : 0)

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

  const toggleFacetValue = (facetKey: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    const paramKey = `${FACET_QUERY_PREFIX}${facetKey}`
    const currentValues = (params.get(paramKey) || "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)

    const nextValues = currentValues.includes(value)
      ? currentValues.filter((item) => item !== value)
      : [...currentValues, value]

    if (nextValues.length) {
      params.set(paramKey, nextValues.join(","))
    } else {
      params.delete(paramKey)
    }

    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  const clearFacetFilters = () => {
    const params = new URLSearchParams(searchParams)

    for (const key of Array.from(params.keys())) {
      if (key.startsWith(FACET_QUERY_PREFIX)) {
        params.delete(key)
      }
    }

    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <aside className="mb-8 px-6 small:sticky small:top-28 small:mb-0 small:min-w-[290px] small:max-w-[290px] small:self-start small:px-0">
      <button
        type="button"
        onClick={() => setIsMobileOpen((prev) => !prev)}
        className="mb-4 flex w-full items-center justify-between rounded-[22px] border border-[var(--door-line)] bg-[var(--door-surface)] px-4 py-4 text-left shadow-[0_16px_36px_rgba(57,35,23,0.06)] small:hidden"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--door-muted)]">
            Фильтры и сортировка
          </p>
          <p className="mt-1 text-sm text-stone-700">
            {activeFilterCount > 0
              ? `Активно фильтров: ${activeFilterCount}`
              : "Откройте фильтры для быстрого подбора"}
          </p>
        </div>
        <span className="rounded-full border border-[var(--door-line)] bg-white px-3 py-2 text-sm font-medium text-stone-900">
          {isMobileOpen ? "Скрыть" : "Открыть"}
        </span>
      </button>
      <div
        className={`rounded-[30px] border border-[var(--door-line)] bg-[linear-gradient(180deg,_rgba(255,250,244,0.98)_0%,_rgba(246,234,218,0.94)_100%)] p-5 shadow-[0_24px_60px_rgba(57,35,23,0.08)] ${
          isMobileOpen ? "block" : "hidden"
        } small:block`}
      >
        <div className="mb-5 border-b border-[var(--door-line)] pb-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--door-muted)]">
            Фильтры каталога
          </p>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            {hasFacetMode
              ? "Сузьте подбор по актуальным параметрам каталога и комбинируйте несколько значений внутри фасета."
              : "Сузьте подбор по бренду, сценарию, стилю и особенностям двери."}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <FilterRadioGroup
            title="Направление"
            items={branchOptions}
            value={branch || "all"}
            handleChange={setBranch}
          />
          {!hasFacetMode && (
            <FilterRadioGroup
              title="Сценарий"
              items={[...SHOWCASE_SEGMENTS]}
              value={segment || "all"}
              handleChange={setSegment}
            />
          )}
          {hasFacetMode &&
            facets.map((facet) => (
              <div
                key={facet.key}
                className="rounded-[24px] border border-[var(--door-line)] bg-white/90 p-4 shadow-[0_16px_36px_rgba(57,35,23,0.06)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                    {facet.label}
                  </p>
                  <span className="rounded-full bg-[var(--door-surface)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-stone-700">
                    {facet.values.length}
                  </span>
                </div>
                <div className="mt-4 grid gap-2">
                  {facet.values.map((item) => (
                    <button
                      key={`${facet.key}:${item.value}`}
                      type="button"
                      onClick={() => toggleFacetValue(facet.key, item.value)}
                      className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                        item.selected
                          ? "border-[var(--door-accent)] bg-[var(--door-accent-soft)] text-[var(--door-ink)]"
                          : "border-[var(--door-line)] bg-[var(--door-surface)] text-stone-700 hover:border-[var(--door-accent)] hover:bg-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-stone-500">
                        {item.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          {hasFacetMode && activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearFacetFilters}
              className="rounded-full border border-[var(--door-line)] bg-white px-4 py-3 text-sm font-medium text-stone-900 transition-colors hover:border-[var(--door-accent)]"
            >
              Сбросить фасеты
            </button>
          )}
          <SortProducts
            sortBy={sortBy}
            setQueryParams={setQueryParams}
            data-testid={dataTestId}
          />
        </div>
        <div className="mt-5 border-t border-[var(--door-line)] pt-5">
          <div className="rounded-[24px] border border-[var(--door-line)] bg-white/85 p-4 shadow-[0_16px_36px_rgba(57,35,23,0.06)]">
            <LeadForm
              type="consultation"
              compact
              title="Нужен быстрый подбор?"
              description="Оставьте контакты. Поможем выбрать серию, уточним проём и подскажем, нужен ли замер до оформления."
            />
          </div>
        </div>
      </div>
    </aside>
  )
}

export default RefinementList
