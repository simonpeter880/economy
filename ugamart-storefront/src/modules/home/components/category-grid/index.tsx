import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  { name: "Smartphones", handle: "smartphones", icon: "📱", color: "bg-blue-50" },
  { name: "Laptops", handle: "laptops", icon: "💻", color: "bg-purple-50" },
  { name: "Audio", handle: "audio-earbuds", icon: "🎧", color: "bg-green-50" },
  { name: "Accessories", handle: "accessories", icon: "🔌", color: "bg-orange-50" },
  { name: "Wearables", handle: "wearables", icon: "⌚", color: "bg-pink-50" },
  { name: "Tablets", handle: "tablets", icon: "📲", color: "bg-cyan-50" },
  { name: "Storage", handle: "storage", icon: "💾", color: "bg-yellow-50" },
  { name: "Networking", handle: "networking", icon: "📡", color: "bg-indigo-50" },
]

export default function CategoryGrid() {
  return (
    <div>
      <h2 className="em-section-title mb-3">🏪 Shop by Category</h2>
      <div className="grid grid-cols-4 small:grid-cols-8 gap-3">
        {categories.map((cat) => (
          <LocalizedClientLink key={cat.handle} href={`/categories/${cat.handle}`}>
            <div className={`em-category-card ${cat.color}`}>
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-xs font-medium text-em-text mt-1 text-center">
                {cat.name}
              </span>
            </div>
          </LocalizedClientLink>
        ))}
      </div>
    </div>
  )
}
