import { useEffect, useState } from 'react'

/** The reference's rotating headline phrases, in order. */
const phrases = ['in Half the Time', 'at Any Scale', 'with Full Control'] as const

function useTypewriter(items: readonly string[], intervalMs = 2400) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs, items])
  return items[index] as string
}

/**
 * Typewriter — the hero headline's gradient accent span. Cycles the phrase
 * every 2400ms and wraps around; the server render ships the first phrase.
 * Mounted inside the H1 in `Hero.astro`.
 */
export function Typewriter() {
  const phrase = useTypewriter(phrases)
  return <span className="text-gradient">{phrase}</span>
}

export default Typewriter
