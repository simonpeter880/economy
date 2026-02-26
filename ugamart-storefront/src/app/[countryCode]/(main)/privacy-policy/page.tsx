import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Electro Mart privacy policy.",
}

export default function PrivacyPolicyPage() {
  return (
    <section className="content-container py-10 small:py-14">
      <h1 className="text-2xl font-bold text-em-text">Privacy Policy</h1>
      <p className="mt-3 text-sm text-em-text-muted max-w-2xl">
        We collect only the information needed to process your orders, improve
        your shopping experience, and provide support securely.
      </p>
    </section>
  )
}
