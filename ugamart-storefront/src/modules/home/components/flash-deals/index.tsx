"use client"

import { useEffect, useMemo, useState } from "react"

import { convertToLocale } from "@lib/util/money"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"

type FlashDealsProps = {
  products: HttpTypes.StoreProduct[]
  region: HttpTypes.StoreRegion
}

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const endOfDay = new Date(now)
      endOfDay.setHours(23, 59, 59, 999)
      const diff = endOfDay.getTime() - now.getTime()

      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return timeLeft
}

function getDiscount(productId: string) {
  let hash = 0

  for (let i = 0; i < productId.length; i += 1) {
    hash = (hash << 5) - hash + productId.charCodeAt(i)
    hash |= 0
  }

  return 15 + (Math.abs(hash) % 36)
}

function formatCountdown(value: number) {
  return String(Math.max(value, 0)).padStart(2, "0")
}

export default function FlashDeals({ products, region: _region }: FlashDealsProps) {
  const timeLeft = useCountdown()
  const dealProducts = useMemo(() => products.slice(0, 12), [products])

  if (!dealProducts.length) {
    return null
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="em-section-title">🔥 Flash Deals</h2>
        <div className="em-countdown animate-countdown-flash">
          Ends in {formatCountdown(timeLeft.hours)}:{formatCountdown(timeLeft.minutes)}:{formatCountdown(timeLeft.seconds)}
        </div>
      </div>

      <ul className="flex gap-3 small:gap-4 overflow-x-auto no-scrollbar pb-2">
        {dealProducts.map((product) => {
          const { cheapestPrice } = getProductPrice({ product })

          if (!cheapestPrice) {
            return null
          }

          const discount = getDiscount(product.id)
          const saleAmount = cheapestPrice.calculated_price_number
          const originalAmount = Math.round((saleAmount * 100) / (100 - discount))

          const originalPrice = convertToLocale({
            amount: originalAmount,
            currency_code: cheapestPrice.currency_code,
          })

          return (
            <li key={product.id} className="shrink-0 w-[160px] small:w-[200px]">
              <LocalizedClientLink href={`/products/${product.handle}`} className="em-card block">
                <div className="relative">
                  <Thumbnail
                    thumbnail={product.thumbnail}
                    images={product.images}
                    size="full"
                    className="!rounded-none !border-0 !shadow-none !bg-em-bg"
                  />
                  <span className="em-badge-sale absolute left-2 top-2">-{discount}%</span>
                </div>

                <div className="p-3">
                  <p className="text-sm font-semibold text-em-text line-clamp-2 min-h-10">
                    {product.title}
                  </p>
                  <p className="mt-2 em-price-old">{originalPrice}</p>
                  <p className="em-price-sale">{cheapestPrice.calculated_price}</p>
                </div>
              </LocalizedClientLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
