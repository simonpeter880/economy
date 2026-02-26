"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { FormEvent, useCallback, useEffect, useState } from "react"

import SortProducts, { SortOptions } from "./sort-products"

type CategoryOption = {
  id: string
  handle: string
  name: string
}

type RefinementListProps = {
  sortBy: SortOptions
  q?: string
  category?: string
  categories: CategoryOption[]
  "data-testid"?: string
}

const RefinementList = ({
  sortBy,
  q,
  category,
  categories,
  "data-testid": dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [searchValue, setSearchValue] = useState(q || "")

  useEffect(() => {
    setSearchValue(q || "")
  }, [q])

  const updateQueryString = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams)

      Object.entries(updates).forEach(([name, value]) => {
        if (!value) {
          params.delete(name)
          return
        }

        params.set(name, value)
      })

      params.delete("page")

      return params.toString()
    },
    [searchParams]
  )

  const pushWithUpdates = (updates: Record<string, string | undefined>) => {
    const query = updateQueryString(updates)
    router.push(`${pathname}?${query}`)
  }

  const setSortQueryParam = (name: string, value: string) => {
    pushWithUpdates({ [name]: value })
  }

  const onSubmitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedValue = searchValue.trim()
    pushWithUpdates({ q: trimmedValue || undefined })
  }

  const onSelectCategory = (handle?: string) => {
    pushWithUpdates({ category: handle || undefined })
  }

  const renderControls = (idPrefix: string) => (
    <>
      <form onSubmit={onSubmitSearch} className="mb-5">
        <label
          htmlFor={`${idPrefix}-store-search`}
          className="block text-sm font-semibold text-em-text mb-2"
        >
          Search products
        </label>
        <input
          id={`${idPrefix}-store-search`}
          type="search"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="e.g. Samsung, blender, earbuds"
          className="w-full h-11 rounded-base border border-em-blue/20 px-3 text-sm text-em-text placeholder:text-em-text-muted focus:outline-none focus:ring-2 focus:ring-em-blue/30"
        />
        <button
          type="submit"
          className="mt-3 h-11 w-full rounded-base bg-em-blue text-em-white font-semibold hover:bg-em-blue-light transition-colors"
        >
          Apply search
        </button>
      </form>

      <div className="rounded-base border border-em-blue/10 bg-em-bg p-4 mb-4">
        <SortProducts
          sortBy={sortBy}
          setQueryParams={setSortQueryParam}
          idPrefix={idPrefix}
          data-testid={dataTestId}
        />
      </div>

      <div className="rounded-base border border-em-blue/10 bg-em-bg p-4">
        <p className="text-sm font-semibold text-em-text mb-3">Categories</p>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory(undefined)}
            className={`text-left text-sm rounded-base px-3 py-2 transition-colors ${
              !category
                ? "bg-em-blue text-white"
                : "bg-white text-em-text hover:text-em-blue"
            }`}
          >
            All categories
          </button>
          {categories.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => onSelectCategory(item.handle)}
              className={`text-left text-sm rounded-base px-3 py-2 transition-colors ${
                category === item.handle
                  ? "bg-em-blue text-white"
                  : "bg-white text-em-text hover:text-em-blue"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </>
  )

  return (
    <aside className="small:min-w-[280px] small:max-w-[280px] small:pr-6 mb-6 small:mb-0">
      <div className="hidden small:block">{renderControls("desktop")}</div>

      <details className="small:hidden rounded-base border border-em-blue/10 bg-white p-4">
        <summary className="cursor-pointer list-none text-sm font-semibold text-em-text">
          Filters & Sort
        </summary>
        <div className="mt-4">{renderControls("mobile")}</div>
      </details>
    </aside>
  )
}

export default RefinementList
