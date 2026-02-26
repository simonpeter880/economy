const testimonials = [
  {
    name: "Aisha N.",
    location: "Kampala",
    quote:
      "Delivery was same-day and the phone was exactly as described. Electro Mart is now my first stop.",
    rating: 5,
  },
  {
    name: "Moses K.",
    location: "Mbarara",
    quote:
      "Clear pricing, fast support, and safe packaging. Checkout was smooth and reliable.",
    rating: 5,
  },
  {
    name: "Sarah T.",
    location: "Gulu",
    quote:
      "I bought kitchen appliances on promo and saved a lot. The quality was excellent.",
    rating: 4,
  },
]

export default function Reviews() {
  return (
    <section className="content-container py-8 small:py-12">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl small:text-2xl font-bold text-em-text">
          Customer reviews
        </h2>
        <p className="text-sm text-em-text-muted">Verified buyers from Uganda</p>
      </div>

      <ul className="grid grid-cols-1 small:grid-cols-2 medium:grid-cols-3 gap-4">
        {testimonials.map((review) => (
          <li
            key={review.name}
            className="rounded-large border border-em-blue/15 bg-em-white p-5 shadow-em-card"
          >
            <p className="text-em-yellow text-base" aria-hidden="true">
              {"★".repeat(review.rating)}
              <span className="text-em-text-muted">{"☆".repeat(5 - review.rating)}</span>
            </p>
            <p className="mt-3 text-sm text-em-text">"{review.quote}"</p>
            <p className="mt-4 text-sm font-semibold text-em-text">{review.name}</p>
            <p className="text-xs text-em-text-muted">{review.location}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
