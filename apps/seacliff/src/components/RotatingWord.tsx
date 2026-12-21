import { useEffect, useState } from 'react'

export const rotatingWords = ['Unforgettable Moments', 'Pure Elegance', 'True Comfort'] as const

/* Rotating headline span for the hero: cycles the three phrases every
   2200 ms (the reference's interval) and wraps around. The static Hero
   authors the rest of the H1; this island owns only the accent span. */
export function RotatingWord() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((index) => (index + 1) % rotatingWords.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  return <span className="text-accent-400">{rotatingWords[wordIndex]}</span>
}

export default RotatingWord
