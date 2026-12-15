import { useEffect, useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'

const taglines = [
  'Constructing Spaces For You',
  'Building Your Solid',
  'High Class Building',
] as const

const slides = [
  {
    seed: 'foundry-hero-1',
    alt: 'Construction worker walking through a concrete tunnel',
  },
  {
    seed: 'foundry-hero-2',
    alt: 'Steel structure of a building under construction',
  },
  {
    seed: 'foundry-hero-3',
    alt: 'High-rise building facade against a blue sky',
  },
] as const

/**
 * Hero — a React island: the rotating tagline slider (6 s auto-advance,
 * prev/next chevrons, three dots) over the darkened construction photo,
 * with the kicker, CTA and slide controls. Server-rendered with the
 * first slide, exactly like the React reference.
 */
export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % taglines.length), 6000)
    return () => clearInterval(timer)
  }, [])

  const goNext = () => setIndex((i) => (i + 1) % taglines.length)
  const goPrev = () => setIndex((i) => (i - 1 + taglines.length) % taglines.length)

  return (
    <section id="home" className="relative flex min-h-[560px] items-center bg-coal">
      <img
        src={`https://picsum.photos/seed/${slides[index]!.seed}/1600/900`}
        alt={slides[index]!.alt}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-coal/90 via-coal/70 to-coal/40"></div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <h1 className="font-display text-2xl font-bold uppercase tracking-[0.2em] text-brand">
          Providing all Kinds of Construction Services
        </h1>
        <p
          aria-live="polite"
          className="mt-6 font-display text-5xl font-bold uppercase leading-none text-white sm:text-6xl"
        >
          {taglines[index]}
        </p>

        <ButtonLink
          href="#work"
          className="mt-10 rounded-none bg-brand px-10 py-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink hover:bg-brand-dark hover:text-ink"
        >
          View Projects
        </ButtonLink>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={goPrev}
          className="rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-brand hover:text-ink"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {/* lucide ChevronLeft */}
            <path d="m15 18-6-6 6-6"></path>
          </svg>
        </button>
        {taglines.map((tagline, i) => (
          <span
            key={tagline}
            aria-hidden="true"
            className={cn('h-2 w-2 rounded-full', i === index ? 'bg-brand' : 'bg-white/40')}
          ></span>
        ))}
        <button
          type="button"
          aria-label="Next slide"
          onClick={goNext}
          className="rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-brand hover:text-ink"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {/* lucide ChevronRight */}
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </button>
      </div>
    </section>
  )
}
