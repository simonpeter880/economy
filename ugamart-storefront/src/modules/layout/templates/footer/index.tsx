import LocalizedClientLink from "@modules/common/components/localized-client-link"

const shopLinks = [
  { name: "Smartphones", href: "/categories/smartphones" },
  { name: "Laptops", href: "/categories/laptops" },
  { name: "Audio & Earbuds", href: "/categories/audio-earbuds" },
  { name: "Accessories", href: "/categories/accessories" },
  { name: "Wearables", href: "/categories/wearables" },
  { name: "All Products", href: "/store" },
]

const customerServiceLinks = [
  { name: "Track Your Order", href: "/account/orders" },
  { name: "Returns & Refunds", href: "/returns" },
  { name: "Shipping Information", href: "/shipping" },
  { name: "FAQs", href: "/faq" },
  { name: "Contact Us", href: "/contact" },
]

const socialLinks = [
  { name: "WhatsApp", href: "https://wa.me/256700000000" },
  { name: "Instagram", href: "https://instagram.com/electromartuganda" },
  { name: "Twitter/X", href: "https://x.com/electromartug" },
]

export default function Footer() {
  return (
    <footer className="w-full bg-em-text text-white mt-8">
      <div className="content-container py-10 small:py-12">
        <div className="grid grid-cols-1 small:grid-cols-2 medium:grid-cols-4 gap-8">
          <div>
            <LocalizedClientLink
              href="/"
              className="text-xl font-extrabold tracking-wide text-white"
            >
              ⚡ Electro Mart
            </LocalizedClientLink>
            <p className="mt-3 text-sm font-semibold text-white">
              Uganda&apos;s #1 Electronics Store
            </p>
            <p className="mt-2 text-sm text-gray-400 leading-6">
              Shop the latest smartphones, laptops, earbuds and accessories. Pay
              with Mobile Money. Fast delivery in Kampala.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-3">
              Shop
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <LocalizedClientLink
                    href={link.href}
                    className="hover:text-em-yellow transition-colors"
                  >
                    {link.name}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-3">
              Customer Service
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {customerServiceLinks.map((link) => (
                <li key={link.name}>
                  <LocalizedClientLink
                    href={link.href}
                    className="hover:text-em-yellow transition-colors"
                  >
                    {link.name}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-3">
              We Accept
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>MTN Mobile Money</li>
              <li>Airtel Money</li>
              <li>Visa</li>
              <li>Mastercard</li>
            </ul>

            <h3 className="text-sm font-semibold uppercase tracking-wide text-white mt-6 mb-3">
              Connect With Us
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-em-yellow transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-gray-700 flex flex-col small:flex-row items-start small:items-center justify-between gap-3 text-sm text-gray-400">
          <p>© 2026 Electro Mart. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <LocalizedClientLink
              href="/privacy-policy"
              className="hover:text-em-yellow transition-colors"
            >
              Privacy Policy
            </LocalizedClientLink>
            <span>|</span>
            <LocalizedClientLink
              href="/terms-of-service"
              className="hover:text-em-yellow transition-colors"
            >
              Terms of Service
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
