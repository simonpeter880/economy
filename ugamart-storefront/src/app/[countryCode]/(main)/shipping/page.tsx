import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping Information",
  description: "Electro Mart shipping coverage and delivery timelines.",
}

export default function ShippingPage() {
  return (
    <section className="content-container py-10 small:py-14">
      <h1 className="text-2xl font-bold text-em-text">Shipping Information</h1>
      <p className="mt-3 text-sm text-em-text-muted max-w-2xl">
        Kampala orders above UGX 100,000 qualify for free delivery. Upcountry
        orders are delivered within 1-3 business days depending on location.
      </p>
    </section>
  )
}
