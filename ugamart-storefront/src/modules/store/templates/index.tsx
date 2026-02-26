import { Suspense } from "react"

import { listCategories } from "@lib/data/categories"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = async ({
  sortBy,
  page,
  q,
  category,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  q?: string
  category?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"
  const searchQuery = q?.trim()
  const selectedCategoryHandle = category?.trim()
  const categories = await listCategories({ limit: 100 })

  const categoryOptions = categories
    ?.filter((item) => !item.parent_category)
    .map((item) => ({
      id: item.id,
      handle: item.handle,
      name: item.name,
    }))

  const selectedCategory = categoryOptions?.find(
    (item) => item.handle === selectedCategoryHandle
  )

  return (
    <section className="bg-em-bg py-6 small:py-8" data-testid="category-container">
      <div className="content-container">
        <div className="rounded-large border border-em-blue/10 bg-em-white p-4 small:p-6 shadow-em-card">
          <div className="mb-6">
            <h1
              className="text-2xl-semi text-em-text"
              data-testid="store-page-title"
            >
              {searchQuery
                ? `Search results for "${searchQuery}"`
                : selectedCategory
                  ? selectedCategory.name
                  : "All products"}
            </h1>
            <p className="text-sm text-em-text-muted mt-1">
              Compare prices and filter quickly across our full catalog.
            </p>
          </div>
          <div className="flex flex-col small:flex-row small:items-start">
            <RefinementList
              sortBy={sort}
              q={searchQuery}
              category={selectedCategoryHandle}
              categories={categoryOptions || []}
            />
            <div className="w-full">
              <Suspense fallback={<SkeletonProductGrid />}>
                <PaginatedProducts
                  sortBy={sort}
                  page={pageNumber}
                  q={searchQuery}
                  categoryId={selectedCategory?.id}
                  countryCode={countryCode}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StoreTemplate
