import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Returns & Refunds",
  description: "Electro Mart returns and refunds policy.",
}

export default function ReturnsPage() {
  return (
    <section className="content-container py-10 small:py-14">
      <h1 className="text-2xl font-bold text-em-text">Returns & Refunds</h1>
      <p className="mt-3 text-sm text-em-text-muted max-w-2xl">
        Returns are accepted within 7 days for eligible products in original
        condition. Reach out to our support team to start a return request.
      </p>
    </section>
  )
}
