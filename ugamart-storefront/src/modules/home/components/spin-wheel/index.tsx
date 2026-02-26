"use client"

import { useEffect, useState } from "react"

type Prize = {
  label: string
  code: string
}

const prizes: Prize[] = [
  { label: "5% Off", code: "ELECTRO5" },
  { label: "10% Off", code: "ELECTRO10" },
  { label: "Free Shipping", code: "FREESHIP" },
  { label: "Try Again", code: "TRYAGAIN" },
  { label: "UGX 5,000 Off", code: "SAVE5000" },
  { label: "15% Off", code: "ELECTRO15" },
]

const STORAGE_KEY = "electro_spin_last_date"

const getTodayKey = () => new Date().toISOString().slice(0, 10)

export default function SpinWheel() {
  const [open, setOpen] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const [result, setResult] = useState<Prize | null>(null)
  const [copied, setCopied] = useState(false)
  const [hasSpunToday, setHasSpunToday] = useState(false)

  useEffect(() => {
    setHasSpunToday(window.localStorage.getItem(STORAGE_KEY) === getTodayKey())
  }, [open])

  const spin = () => {
    if (isSpinning || hasSpunToday) {
      return
    }

    const index = Math.floor(Math.random() * prizes.length)
    const prize = prizes[index]
    const target = 1440 + Math.floor(Math.random() * 360)

    setResult(null)
    setCopied(false)
    setIsSpinning(true)
    setRotation((prev) => prev + target)

    window.setTimeout(() => {
      setResult(prize)
      setIsSpinning(false)
      window.localStorage.setItem(STORAGE_KEY, getTodayKey())
      setHasSpunToday(true)
    }, 3000)
  }

  const copyCode = async () => {
    if (!result) {
      return
    }

    try {
      await navigator.clipboard.writeText(result.code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-em-yellow text-2xl shadow-lg animate-pulse-deal"
        aria-label="Open spin wheel"
      >
        🎁
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 h-9 w-9 rounded-full bg-em-bg text-em-text"
              aria-label="Close"
            >
              ✕
            </button>

            <h3 className="text-lg font-bold text-em-text">Spin to Win</h3>
            <p className="text-sm text-em-text-muted mt-1">
              {hasSpunToday ? "Come back tomorrow!" : "Spin once today and get a reward."}
            </p>

            <div className="mt-5 flex justify-center">
              <div className="relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-b-[14px] border-l-transparent border-r-transparent border-b-em-red z-10" />
                <div
                  className="h-56 w-56 rounded-full border-8 border-em-blue"
                  style={{
                    background:
                      "conic-gradient(#ffc107 0deg 60deg, #1565c0 60deg 120deg, #4caf50 120deg 180deg, #0d47a1 180deg 240deg, #ffc107 240deg 300deg, #1565c0 300deg 360deg)",
                    transform: `rotate(${rotation}deg)`,
                    transition: "transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)",
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={spin}
              disabled={isSpinning || hasSpunToday}
              className="mt-5 w-full h-11 rounded-full bg-em-blue text-white font-semibold hover:bg-em-blue-light disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSpinning ? "Spinning..." : hasSpunToday ? "Come back tomorrow!" : "Spin now"}
            </button>

            {result && (
              <div className="mt-4 rounded-base bg-em-bg p-4 animate-bounce-in">
                <p className="text-sm font-semibold text-em-text">
                  Congratulations! You won <span className="text-em-red">{result.label}</span>
                </p>
                <p className="text-xs text-em-text-muted mt-1">Promo code: {result.code}</p>
                <button
                  type="button"
                  onClick={copyCode}
                  className="mt-3 h-10 px-4 rounded-full bg-em-yellow text-em-text font-semibold hover:bg-em-yellow-dark"
                >
                  {copied ? "Copied" : "Copy Code"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
