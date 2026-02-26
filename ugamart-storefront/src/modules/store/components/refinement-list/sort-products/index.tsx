"use client"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: SortOptions) => void
  idPrefix?: string
  "data-testid"?: string
}

const sortOptions: { value: SortOptions; label: string }[] = [
  {
    value: "price_asc",
    label: "Price: Low to High",
  },
  {
    value: "price_desc",
    label: "Price: High to Low",
  },
  {
    value: "created_at",
    label: "Newest First",
  },
]

const SortProducts = ({
  "data-testid": dataTestId,
  sortBy,
  setQueryParams,
  idPrefix = "store",
}: SortProductsProps) => {
  const handleChange = (value: SortOptions) => {
    setQueryParams("sortBy", value)
  }

  return (
    <div>
      <label
        htmlFor={`${idPrefix}-sort-products`}
        className="block text-sm font-semibold text-em-text mb-2"
      >
        Sort by
      </label>
      <select
        id={`${idPrefix}-sort-products`}
        value={sortBy}
        onChange={(event) => handleChange(event.target.value as SortOptions)}
        className="w-full h-11 rounded-base border border-em-blue/20 px-3 text-sm text-em-text bg-white focus:outline-none focus:ring-2 focus:ring-em-blue/30"
        data-testid={dataTestId}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SortProducts
