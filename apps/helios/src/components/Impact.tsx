import { useEffect, useRef, useState } from 'react'
import { Glyph } from './Glyph'
import { Reveal } from './Reveal'

interface CounterProps {
  value: number
  label: string
  paths: readonly string[]
  circles?: readonly { cx: string; cy: string; r: string }[]
}

function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/* Animated counter: counts up from 0 when it scrolls into view. Falls back
   to the final value instantly when IntersectionObserver is unavailable
   (jsdom), matching the demo's count-up behavior. */
function Counter({ value, label, paths, circles }: CounterProps) {
  const [display, setDisplay] = useState(0)
  const [started, setStarted] = useState(false)
  /* Without IntersectionObserver (jsdom included) nothing ever triggers the
     count-up, so the final figures are derived during render instead of
     being written back from the effect. */
  const shown = typeof IntersectionObserver === 'undefined' ? value : display

  const startRef = useRef<number | null>(null)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      }
    })
    observer.observe(document.getElementById(`impact-counter-${label}`)!)
    return () => observer.disconnect()
  }, [label])

  useEffect(() => {
    if (!started) {
      return
    }
    const animate = (now: number) => {
      if (startRef.current === null) {
        startRef.current = now
      }
      const progress = Math.min((now - startRef.current) / 1200, 1)
      setDisplay(value * progress)
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [started, value])

  return (
    <div id={`impact-counter-${label}`} className="text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
        <Glyph paths={paths} circles={circles} className="h-6 w-6" />
      </span>
      <div className="mt-3 text-3xl font-extrabold text-white lg:text-4xl">
        {formatNumber(shown)}
      </div>
      <div className="mt-1 text-sm font-medium text-white/80">{label}</div>
    </div>
  )
}

/* lucide geometry, extracted from the reference's icon modules */
const leafPaths = [
  'M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20',
  'M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13',
]
const sproutPaths = [
  'M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3',
  'M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4',
  'M5 21h14',
]
const plugPaths = [
  'M12 22v-5',
  'M15 8V2',
  'M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z',
  'M9 8V2',
]
const trendingUpPaths = ['M16 7h6v6', 'm22 7-8.5 8.5-5-5L2 17']

const counters = [
  { value: 25000, label: 'Tons CO2 Offset', paths: leafPaths },
  { value: 1500000, label: 'Trees Equivalent', paths: sproutPaths },
  { value: 48000000, label: 'kWh Generated', paths: plugPaths },
  { value: 12000, label: 'Homes Powered', paths: trendingUpPaths },
] as const

export function Impact() {
  return (
    <section className="bg-primary-600 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white">
              Impact
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our Environmental Impact
            </h2>
            <p className="mt-4 text-lg text-white/85">
              Every system we install moves us closer to a cleaner, more sustainable grid.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {counters.map((counter) => (
            <Counter key={counter.label} {...counter} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Impact
