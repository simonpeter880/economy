import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Electro Mart terms and conditions.",
}

export default function TermsOfServicePage() {
  return (
    <section className="content-container py-10 small:py-14">
      <h1 className="text-2xl font-bold text-em-text">Terms of Service</h1>
      <p className="mt-3 text-sm text-em-text-muted max-w-2xl">
        By using Electro Mart, you agree to our terms on orders, payments,
        shipping, returns, and responsible use of the platform.
      </p>
    </section>
  )
}
