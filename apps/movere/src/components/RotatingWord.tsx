import { useEffect, useState } from 'react'

export const rotatingWords = ['Fast & Reliable', 'Safe & Secure', 'Smooth & Easy'] as const

/* Rotating headline word for the hero: cycles the three phrases every
   2600 ms (the reference's interval) and wraps around. The static Hero
   authors the rest of the H1; this island owns only the gradient span. */
export function RotatingWord() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((index) => (index + 1) % rotatingWords.length)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  return <span className="text-gradient">{rotatingWords[wordIndex]}</span>
}

export default RotatingWord
