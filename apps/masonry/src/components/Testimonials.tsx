/**
 * Testimonials — a React island: the `#testimonials` paper band with
 * the kicker, the heading, the single-quote figure (lucide Quote
 * glyph, author + role) and the prev/next slider controls with the
 * live "n / 3" counter — the state a static band cannot hold.
 */
import { useState } from 'react'

const testimonials = [
  {
    author: 'Falcon Astle',
    role: 'Google Android',
    quote:
      'If you are looking at blank cassettes on the web, you are probably looking for a team that delivers. Masonry turned our brief into a landmark.',
  },
  {
    author: 'Falcon Astle',
    role: 'Google Android',
    quote:
      'From the first sketch to the final walkthrough, the process was precise and transparent. Ut enim ad minim veniam — exactly what we hoped for.',
  },
  {
    author: 'Falcon Astle',
    role: 'Google Android',
    quote:
      'The interiors balance light and material beautifully. Consectetur adipisicing elit, sed do eiusmod tempor — we could not be happier.',
  },
] as const

/** lucide Quote (two paths) + ChevronLeft / ChevronRight geometry. */
const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const current = testimonials[index]!
  const total = testimonials.length

  const next = () => setIndex((i) => (i + 1) % total)
  const prev = () => setIndex((i) => (i - 1 + total) % total)

  return (
    <section id="testimonials" className="bg-paper py-20 dark:bg-gray-950">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Client Love</p>
        <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-14 bg-brand"></span>
        <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-tight text-ink dark:text-white">
          Testimonials
        </h2>

        <figure className="mt-12 bg-white p-10 shadow-sm dark:bg-gray-900">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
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
              {quotePaths.map((d) => (
                <path key={d} d={d}></path>
              ))}
            </svg>
          </span>
          <blockquote className="mt-6 text-base leading-relaxed text-mist dark:text-gray-400">
            {current.quote}
          </blockquote>
          <figcaption className="mt-6">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-ink dark:text-white">
              {current.author}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {current.role}
            </p>
          </figcaption>
        </figure>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-ink transition-colors hover:border-brand hover:text-brand dark:border-gray-700 dark:text-white"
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
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>

          <span aria-live="polite" className="text-sm font-semibold text-ink dark:text-white">
            <span aria-hidden="true" className="text-brand">
              {index + 1}
            </span>{' '}
            / {total}
          </span>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-ink transition-colors hover:border-brand hover:text-brand dark:border-gray-700 dark:text-white"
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
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
