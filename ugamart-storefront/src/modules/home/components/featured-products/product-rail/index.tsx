import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
      limit: 8,
    },
  })

  if (!pricedProducts?.length) {
    return null
  }

  return (
    <section className="content-container py-4 small:py-6">
      <div className="bg-white rounded-xl p-4 small:p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="em-section-title">{collection.title}</h2>
          <div className="[&_p]:!text-em-blue [&_p]:!font-semibold">
            <InteractiveLink href={`/collections/${collection.handle}`}>
              View all
            </InteractiveLink>
          </div>
        </div>

        <ul className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 gap-x-4 gap-y-6">
          {pricedProducts.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
