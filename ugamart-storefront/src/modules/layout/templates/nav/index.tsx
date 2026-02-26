import { retrieveCart } from "@lib/data/cart"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import HeaderSearch from "@modules/layout/components/nav-search"
import SideMenu from "@modules/layout/components/side-menu"

const categoryLinks = [
  { href: "/categories/smartphones", label: "📱 Phones" },
  { href: "/categories/laptops", label: "💻 Laptops" },
  { href: "/categories/audio-earbuds", label: "🎧 Audio" },
  { href: "/categories/accessories", label: "🔌 Accessories" },
  { href: "/categories/wearables", label: "⌚ Wearables" },
  { href: "/categories/storage", label: "💾 Storage" },
  { href: "/categories/networking", label: "📡 WiFi" },
]

export default async function Nav() {
  const [regions, locales, currentLocale, cart] = await Promise.all([
    listRegions().then((items: StoreRegion[]) => items),
    listLocales(),
    getLocale(),
    retrieveCart().catch(() => null),
  ])

  const cartCount =
    cart?.items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-em-yellow text-em-text text-center text-xs py-1 font-medium">
        Free delivery in Kampala on orders above UGX 100,000 🚚
      </div>

      <header className="em-gradient-header">
        <nav className="content-container flex items-center justify-between h-14 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <SideMenu
              regions={regions}
              locales={locales}
              currentLocale={currentLocale}
            />
            <LocalizedClientLink
              href="/"
              className="text-white font-bold text-lg whitespace-nowrap"
              data-testid="nav-store-link"
            >
              ⚡ Electro Mart
            </LocalizedClientLink>
          </div>

          <div className="hidden small:flex flex-1 max-w-xl">
            <HeaderSearch className="w-full" />
          </div>

          <div className="flex items-center gap-4 text-white">
            <LocalizedClientLink
              href="/account"
              className="h-11 w-11 inline-flex items-center justify-center rounded-full hover:bg-white/15 transition-colors"
              data-testid="nav-account-link"
              aria-label="Account"
            >
              <span aria-hidden="true" className="text-lg">
                👤
              </span>
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/cart"
              className="relative h-11 w-11 inline-flex items-center justify-center rounded-full hover:bg-white/15 transition-colors"
              data-testid="nav-cart-link"
              aria-label="Cart"
            >
              <span aria-hidden="true" className="text-lg">
                🛒
              </span>
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-em-yellow text-em-text text-[10px] font-bold inline-flex items-center justify-center">
                {cartCount}
              </span>
            </LocalizedClientLink>
          </div>
        </nav>
      </header>

      <div className="small:hidden em-gradient-header px-4 pb-3">
        <HeaderSearch className="w-full" />
      </div>

      <div className="bg-white border-b shadow-sm overflow-x-auto no-scrollbar">
        <div className="content-container flex items-center gap-6 h-10 text-sm whitespace-nowrap">
          {categoryLinks.map((link) => (
            <LocalizedClientLink
              key={link.href}
              href={link.href}
              className="text-em-text hover:text-em-blue font-medium"
            >
              {link.label}
            </LocalizedClientLink>
          ))}
          <LocalizedClientLink
            href="/store"
            className="text-em-red font-semibold"
          >
            🔥 All Deals
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
