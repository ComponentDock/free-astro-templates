import { useEffect, useState } from 'react'

const phrases = [
  'Inspiration For Joyful Living.',
  'Effective Therapy Against Stress.',
  'Flexibility is A Second Power.',
] as const

/**
 * Typewriter island (`client:load`): the hero's rotating headline — types the
 * current phrase (80ms/char), pauses on the full phrase (1600ms), deletes it
 * (40ms/char) and rotates to the next (300ms), with a blinking caret. The
 * static export ships the first phrase fully typed, matching the reference's
 * default state.
 */
export function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typed, setTyped] = useState<string>(phrases[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]!
    let timeout: ReturnType<typeof setTimeout>
    if (!deleting && typed.length < current.length) {
      timeout = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 80)
    } else if (!deleting && typed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && typed.length > 0) {
      timeout = setTimeout(() => setTyped(current.slice(0, typed.length - 1)), 40)
    } else {
      timeout = setTimeout(() => {
        setDeleting(false)
        setPhraseIndex((index) => (index + 1) % phrases.length)
      }, 300)
    }
    return () => clearTimeout(timeout)
  }, [typed, deleting, phraseIndex])

  return (
    <h1 className="text-4xl font-extralight text-black sm:text-6xl lg:text-[80px] lg:leading-[1.1]">
      {typed}
      <span aria-hidden="true" className="ml-0.5 animate-pulse border-r-2 border-black" />
    </h1>
  )
}

export default Typewriter
