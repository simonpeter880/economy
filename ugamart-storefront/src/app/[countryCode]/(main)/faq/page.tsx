import { Metadata } from "next"

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about Electro Mart.",
}

export default function FaqPage() {
  return (
    <section className="content-container py-10 small:py-14">
      <h1 className="text-2xl font-bold text-em-text">FAQs</h1>
      <p className="mt-3 text-sm text-em-text-muted max-w-2xl">
        Find answers about payments, delivery, warranties, and product
        availability. For anything else, contact our support team.
      </p>
    </section>
  )
}
