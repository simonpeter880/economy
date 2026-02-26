"use client"

import { KeyboardEvent, TouchEvent, useEffect, useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const slides = [
  {
    title: "⚡ Flash Deals",
    subtitle: "Up to 50% Off Smartphones",
    cta: "Shop Now",
    href: "/store",
    gradient: "from-em-blue to-em-blue-dark",
    textColor: "text-white",
    buttonClass: "bg-em-yellow text-em-text hover:bg-em-yellow-dark",
  },
  {
    title: "🎧 New Arrivals",
    subtitle: "Latest Earbuds & Speakers",
    cta: "Explore",
    href: "/categories/audio-earbuds",
    gradient: "from-gray-900 to-gray-700",
    textColor: "text-white",
    buttonClass: "bg-white text-em-text hover:bg-gray-100",
  },
  {
    title: "🚚 Free Delivery",
    subtitle: "In Kampala on orders over UGX 100,000",
    cta: "Start Shopping",
    href: "/store",
    gradient: "from-em-green to-green-700",
    textColor: "text-white",
    buttonClass: "bg-white text-green-800 hover:bg-green-50",
  },
  {
    title: "💰 Mobile Money",
    subtitle: "Pay with MTN MoMo & Airtel Money",
    cta: "Learn More",
    href: "/store",
    gradient: "from-em-yellow to-em-yellow-dark",
    textColor: "text-em-text",
    buttonClass: "bg-em-blue text-white hover:bg-em-blue-light",
  },
]

const SWIPE_THRESHOLD = 50

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.changedTouches[0]?.clientX ?? null)
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) {
      return
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % slides.length)
      } else {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
      }
    }

    setTouchStartX(null)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }

    if (event.key === "ArrowLeft") {
      setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
    }
  }

  return (
    <div className="relative overflow-hidden h-[200px] small:h-[300px]">
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Promotional banners"
      >
        {slides.map((slide) => (
          <LocalizedClientLink
            key={slide.title}
            href={slide.href}
            className={`min-w-full h-full bg-gradient-to-r ${slide.gradient}`}
          >
            <div className={`content-container h-full flex flex-col justify-center ${slide.textColor}`}>
              <h1 className="text-2xl small:text-4xl font-bold">{slide.title}</h1>
              <p className="mt-2 text-sm small:text-lg opacity-95">{slide.subtitle}</p>
              <span
                className={`mt-4 inline-flex items-center justify-center h-10 px-5 rounded-full text-sm font-semibold transition-colors w-fit ${slide.buttonClass}`}
              >
                {slide.cta}
              </span>
            </div>
          </LocalizedClientLink>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="h-11 w-11 inline-flex items-center justify-center"
            aria-label={`Go to ${slide.title}`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                index === activeIndex ? "bg-white" : "bg-white/50"
              }`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default Hero
