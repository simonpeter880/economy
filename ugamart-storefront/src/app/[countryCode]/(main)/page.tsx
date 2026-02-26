import { Metadata } from "next"

import { listCollections } from "@lib/data/collections"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import CategoryGrid from "@modules/home/components/category-grid"
import FeaturedProducts from "@modules/home/components/featured-products"
import FlashDeals from "@modules/home/components/flash-deals"
import Hero from "@modules/home/components/hero"
import SpinWheel from "@modules/home/components/spin-wheel"

export const metadata: Metadata = {
  title: "Electro Mart — Uganda's #1 Electronics Store",
  description:
    "Shop phones, laptops, earbuds & accessories with Mobile Money. Fast delivery in Kampala.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params
  const region = await getRegion(countryCode)

  if (!region) return null

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      limit: 12,
      fields: "*variants.calculated_price",
    },
  })

  return (
    <div className="bg-em-bg min-h-screen">
      <Hero />

      <div className="content-container py-4">
        <CategoryGrid />
      </div>

      <div className="content-container py-4">
        <FlashDeals products={products || []} region={region} />
      </div>

      {collections && collections.length > 0 && (
        <div className="py-4">
          <ul className="flex flex-col">
            <FeaturedProducts collections={collections} region={region} />
          </ul>
        </div>
      )}

      <SpinWheel />
    </div>
  )
}
