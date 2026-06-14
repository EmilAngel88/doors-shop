"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useState } from "react"
import { SHOWCASE_SEGMENTS } from "@lib/showcase-catalog"
import type { CatalogFacet, CatalogFacetMap } from "@lib/catalog-filters"
import { FACET_QUERY_PREFIX, splitCatalogFacets } from "@lib/catalog-filters"

import FilterRadioGroup from "@modules/common/components/filter-radio-group"
import SortProducts, { SortOptions } from "./sort-products"
import LeadForm from "@modules/site/components/lead-form"

type RefinementListProps = {
  sortBy: SortOptions
  branch?: string
  segment?: string
  facets?: CatalogFacet[]
  selectedFacets?: CatalogFacetMap
  resultsCount?: number
  layout?: "sidebar" | "top"
  search?: boolean
  "data-testid"?: string
}

const branchOptions = [
  { value: "all", label: "Все направления" },
  { value: "ferroni", label: "Ferroni" },
  { value: "moi-dveri", label: "Мои Двери" },
]

const facetSectionClasses =
  "rounded-[22px] border border-[var(--door-line)] bg-white/92 p-4 shadow-[0_12px_28px_rgba(57,35,23,0.05)]"

const RefinementList = ({
  sortBy,
  branch,
  segment,
  facets = [],
  selectedFacets = {},
  resultsCount = 0,
  layout = "sidebar",
  "data-testid": dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const hasFacetMode =
    facets.length > 0 || Object.keys(selectedFacets).length > 0
  const { primary, secondary } = splitCatalogFacets(facets)

  const activeFilterCount =
    Object.values(selectedFacets).reduce((total, values) => total + values.length, 0) +
    (branch && branch !== "all" ? 1 : 0)

  const activeSelections = [
    ...(branch && branch !== "all"
      ? [
          {
            key: "branch",
            value: branch,
            label:
              branchOptions.find((option) => option.value === branch)?.label || branch,
          },
        ]
      : []),
    ...facets.flatMap((facet) =>
      facet.values
        .filter((value) => value.selected)
        .map((value) => ({
          key: facet.key,
          value: value.value,
          label: `${facet.label}: ${value.label}`,
        }))
    ),
  ]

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

  const clearAllFilters = () => {
    const params = new URLSearchParams(searchParams)

    for (const key of Array.from(params.keys())) {
      if (key.startsWith(FACET_QUERY_PREFIX)) {
        params.delete(key)
      }
    }

    params.delete("branch")
    params.delete("page")
    router.push(`${pathname}?${params.toString()}`)
  }

  const branchChips = branchOptions.map((option) => {
    const active = (branch || "all") === option.value

    return (
      <button
        key={option.value}
        type="button"
        onClick={() => setBranch(option.value)}
        className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${
          active
            ? "border-[var(--door-accent)] bg-[var(--door-accent-soft)] text-[var(--door-ink)]"
            : "border-[var(--door-line)] bg-white text-stone-700 hover:border-[var(--door-accent)] hover:bg-[var(--door-surface)]"
        }`}
      >
        {option.label}
      </button>
    )
  })

  const renderFacetSection = (facet: CatalogFacet, compact = false) => (
    <div
      key={facet.key}
      className={`${facetSectionClasses} ${compact ? "min-h-full" : ""}`}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
          {facet.label}
        </p>
        <span className="rounded-full bg-[var(--door-surface)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-stone-700">
          {facet.values.length}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {facet.values.map((item) => (
          <button
            key={`${facet.key}:${item.value}`}
            type="button"
            onClick={() => toggleFacetValue(facet.key, item.value)}
            className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-sm transition-colors ${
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
  )

  if (layout === "top") {
    return (
      <section className="grid gap-4">
        <div className="rounded-[30px] border border-[var(--door-line)] bg-[linear-gradient(180deg,_rgba(255,250,244,0.98)_0%,_rgba(246,234,218,0.94)_100%)] p-4 shadow-[0_24px_60px_rgba(57,35,23,0.08)] lg:p-5">
          <div className="flex flex-col gap-4 border-b border-[var(--door-line)] pb-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--door-muted)]">
                Фильтры каталога
              </p>
              <h2 className="mt-2 font-serif text-2xl text-stone-950 lg:text-[2rem]">
                Быстрый подбор нужной модели
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
                Ключевые параметры остаются на виду, а остальные открываются
                только тогда, когда действительно нужны.
              </p>
            </div>
            <div className="grid gap-2 rounded-[22px] border border-[var(--door-line)] bg-white/85 px-4 py-3 text-sm text-stone-700 sm:min-w-[260px]">
              <div className="flex items-center justify-between gap-6">
                <span>Найдено моделей</span>
                <span className="font-semibold text-lg text-stone-950">{resultsCount}</span>
              </div>
              <div className="flex items-center justify-between gap-6">
                <span>Активных фильтров</span>
                <span className="font-semibold text-stone-950">{activeFilterCount}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            <div className="grid gap-3 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)]">
              <div className={facetSectionClasses}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                    Направление
                  </p>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs font-medium uppercase tracking-[0.14em] text-stone-700 transition-colors hover:text-stone-950"
                    >
                      Сбросить всё
                    </button>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">{branchChips}</div>
              </div>

              {hasFacetMode && !!primary.length && (
                <div className="grid gap-3 md:grid-cols-2">
                  {primary.map((facet) => renderFacetSection(facet, true))}
                </div>
              )}
            </div>

            {activeSelections.length > 0 && (
              <div className="rounded-[22px] border border-dashed border-[var(--door-line)] bg-white/75 px-4 py-3">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                      Выбранные параметры
                    </p>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      Можно убрать отдельный параметр или начать подбор заново.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="rounded-full border border-[var(--door-line)] bg-white px-4 py-2.5 text-sm font-medium text-stone-900 transition-colors hover:border-[var(--door-accent)]"
                  >
                    Очистить подбор
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeSelections.map((item) => (
                    <button
                      key={`${item.key}:${item.value}`}
                      type="button"
                      onClick={() =>
                        item.key === "branch"
                          ? setBranch("all")
                          : toggleFacetValue(item.key, item.value)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--door-accent)] bg-[var(--door-accent-soft)] px-3.5 py-2 text-sm text-[var(--door-ink)] transition-colors hover:bg-white"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs uppercase tracking-[0.12em]">x</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              className="flex items-center justify-between rounded-[22px] border border-[var(--door-line)] bg-white/85 px-4 py-3.5 text-left shadow-[0_16px_36px_rgba(57,35,23,0.06)]"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                  Все фильтры и сортировка
                </p>
                <p className="mt-1 text-sm leading-6 text-stone-700">
                  {secondary.length
                    ? `Открыть ещё ${secondary.length} параметров и сортировку`
                    : "Открыть настройки выдачи"}
                </p>
              </div>
              <span className="rounded-full border border-[var(--door-line)] bg-white px-3 py-2 text-sm font-medium text-stone-900">
                {isMobileOpen ? "Скрыть" : "Открыть"}
              </span>
            </button>

            <div
              className={`${isMobileOpen ? "grid" : "hidden"} gap-4 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start xl:gap-5`}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {secondary.map((facet) => renderFacetSection(facet))}
              </div>
              <div className="grid gap-4">
                <SortProducts
                  sortBy={sortBy}
                  setQueryParams={setQueryParams}
                  data-testid={dataTestId}
                />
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
          </div>
        </div>
      </section>
    )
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
              <div key={facet.key}>{renderFacetSection(facet)}</div>
            ))}
          {hasFacetMode && activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="rounded-full border border-[var(--door-line)] bg-white px-4 py-3 text-sm font-medium text-stone-900 transition-colors hover:border-[var(--door-accent)]"
            >
              Сбросить всё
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
