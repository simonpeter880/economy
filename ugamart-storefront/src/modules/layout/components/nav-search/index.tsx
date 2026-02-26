"use client"

import { FormEvent, useState } from "react"
import { useParams, useRouter } from "next/navigation"

type HeaderSearchProps = {
  placeholder?: string
  className?: string
}

const HeaderSearch = ({
  placeholder = "Search phones, laptops, accessories...",
  className,
}: HeaderSearchProps) => {
  const router = useRouter()
  const params = useParams<{ countryCode: string }>()
  const [searchTerm, setSearchTerm] = useState("")

  const countryCode = Array.isArray(params?.countryCode)
    ? params.countryCode[0]
    : params?.countryCode

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!countryCode) {
      return
    }

    const trimmed = searchTerm.trim()
    const query = trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""

    router.push(`/${countryCode}/store${query}`)
  }

  return (
    <form onSubmit={onSubmit} className={className}>
      <div className="relative w-full">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder={placeholder}
          className="w-full py-2 px-4 pr-10 rounded-full text-sm bg-white/20 text-white placeholder-white/70 focus:bg-white focus:text-em-text focus:placeholder-em-text-muted outline-none transition-colors"
          aria-label="Search products"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 pointer-events-none">
          🔍
        </span>
      </div>
    </form>
  )
}

export default HeaderSearch
