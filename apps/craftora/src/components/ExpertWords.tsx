import { useEffect, useState } from 'react'

const expertWords = ['Web Apps', 'WordPress', 'Mobile Apps'] as const
const ROTATION_MS = 2000

/**
 * Rotating expertise word — the hero headline's only behaviour, so the h1
 * itself is the island while the surrounding hero band stays static
 * `.astro`. Rotates every 2 s, exactly like the React reference.
 */
export default function ExpertWords() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((index) => (index + 1) % expertWords.length)
    }, ROTATION_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <h1 className="text-3xl font-normal text-white sm:text-5xl">
      We Are Expert in <span className="text-primary-400">{expertWords[wordIndex]}</span>
    </h1>
  )
}
