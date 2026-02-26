import { Text } from "@medusajs/ui"

import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

function getProductRating(productId: string) {
  let hash = 0

  for (let i = 0; i < productId.length; i += 1) {
    hash = (hash << 5) - hash + productId.charCodeAt(i)
    hash |= 0
  }

  const rating = 3.5 + (Math.abs(hash) % 15) / 10
  const reviews = 10 + (Math.abs(hash) % 490)

  return { rating: Math.round(rating * 10) / 10, reviews }
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="em-rating text-xs" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.round(rating) ? "em-star" : "em-star-empty"}
        >
          ★
        </span>
      ))}
    </div>
  )
}

function getDiscount(productId: string) {
  let hash = 0

  for (let i = 0; i < productId.length; i += 1) {
    hash = (hash << 5) - hash + productId.charCodeAt(i)
    hash |= 0
  }

  return 5 + (Math.abs(hash) % 26)
}

export default async function ProductPreview({
  product,
  isFeatured: _isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({ product })
  const { rating, reviews } = getProductRating(product.id || product.handle || "product")
  const discount = getDiscount(product.id || product.handle || "product")

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block"
      data-testid="product-wrapper"
    >
      <article className="em-card relative h-full" aria-label={product.title}>
        <span className="em-badge-sale absolute left-2 top-2 z-10">-{discount}%</span>

        <Thumbnail thumbnail={product.thumbnail} images={product.images} size="square" />

        <div className="p-2 space-y-2">
          <Text
            className="text-sm font-semibold text-em-text line-clamp-2"
            data-testid="product-title"
          >
            {product.title}
          </Text>

          <div className="flex items-center gap-2 text-xs text-em-text-muted">
            <Stars rating={rating} />
            <span>
              {rating} ({reviews})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>

          {cheapestPrice && cheapestPrice.calculated_price_number > 100000 && (
            <p className="text-em-green text-xs">Free Delivery</p>
          )}
        </div>
      </article>
    </LocalizedClientLink>
  )
}
