import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Electro Mart customer support.",
}

export default function ContactPage() {
  return (
    <section className="content-container py-10 small:py-14">
      <h1 className="text-2xl font-bold text-em-text">Contact Us</h1>
      <p className="mt-3 text-sm text-em-text-muted max-w-2xl">
        Need help with an order or product? Reach us by phone, WhatsApp, or
        email and our team will assist you as quickly as possible.
      </p>
    </section>
  )
}
