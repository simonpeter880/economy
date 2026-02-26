"use client"

import { useMemo } from "react"

type ProductReviewsProps = {
  productId: string
}

type Review = {
  name: string
  rating: number
  date: string
  text: string
}

const reviewerNames = [
  "Sarah N.",
  "David M.",
  "Grace K.",
  "Joseph O.",
  "Amina B.",
  "Peter T.",
  "Faith W.",
  "Moses K.",
]

const reviewTexts = [
  "Great phone for the price! Battery lasts all day.",
  "Fast delivery to Kampala, arrived in 2 days.",
  "Screen quality is amazing for this price range.",
  "Good value, works perfectly with my MTN MoMo.",
  "Camera is decent, not the best but good enough.",
  "Been using for 3 months, no issues at all.",
  "Excellent build quality, feels premium.",
  "Customer service was very helpful.",
]

const ratingBreakdown = [
  { stars: 5, percent: 60 },
  { stars: 4, percent: 25 },
  { stars: 3, percent: 10 },
  { stars: 2, percent: 3 },
  { stars: 1, percent: 2 },
]

const hashString = (value: string) => {
  let hash = 0

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }

  return Math.abs(hash)
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="em-rating text-xs" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? "em-star" : "em-star-empty"}>
          ★
        </span>
      ))}
    </div>
  )
}

const formatReviewDate = (daysAgo: number) => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

const ProductReviews = ({ productId }: ProductReviewsProps) => {
  const reviews = useMemo<Review[]>(() => {
    const seed = hashString(productId)
    const count = 3 + (seed % 3)

    return Array.from({ length: count }).map((_, index) => {
      const name = reviewerNames[(seed + index * 7) % reviewerNames.length]
      const text = reviewTexts[(seed + index * 5) % reviewTexts.length]
      const rating = 3 + ((seed + index) % 3)
      const date = formatReviewDate(3 + ((seed + index * 11) % 90))

      return {
        name,
        rating,
        date,
        text,
      }
    })
  }, [productId])

  const overallRating = useMemo(() => {
    if (!reviews.length) {
      return 0
    }

    const total = reviews.reduce((sum, review) => sum + review.rating, 0)
    return Math.round((total / reviews.length) * 10) / 10
  }, [reviews])

  return (
    <section className="content-container pb-10 small:pb-16" data-testid="product-reviews">
      <div className="rounded-large border border-em-blue/10 bg-white p-4 small:p-6 shadow-sm">
        <h2 className="em-section-title">⭐ Customer Reviews</h2>

        <div className="mt-4 grid grid-cols-1 medium:grid-cols-[220px_1fr] gap-6">
          <div>
            <p className="text-3xl font-bold text-em-text">{overallRating} out of 5</p>
            <div className="mt-1">
              <Stars rating={Math.round(overallRating)} />
            </div>
            <p className="mt-1 text-sm text-em-text-muted">Based on {reviews.length} reviews</p>
          </div>

          <div className="space-y-2">
            {ratingBreakdown.map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <span className="w-12 text-sm text-em-text-muted">{item.stars}★</span>
                <div className="h-2 flex-1 bg-em-bg rounded-full overflow-hidden">
                  <div className="h-full bg-em-yellow" style={{ width: `${item.percent}%` }} />
                </div>
                <span className="w-10 text-right text-sm text-em-text-muted">{item.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {reviews.map((review, index) => (
            <article key={`${review.name}-${index}`} className="rounded-base border border-em-blue/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-em-text">{review.name}</p>
                  <p className="text-xs text-em-text-muted">{review.date}</p>
                </div>
                <span className="em-badge-new">✓ Verified Purchase</span>
              </div>

              <div className="mt-2">
                <Stars rating={review.rating} />
              </div>
              <p className="mt-2 text-sm text-em-text">{review.text}</p>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => window.alert("Coming soon!")}
          className="mt-6 h-11 px-5 rounded-full bg-em-blue text-white font-semibold hover:bg-em-blue-light transition-colors"
        >
          Write a Review
        </button>
      </div>
    </section>
  )
}

export default ProductReviews
