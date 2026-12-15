import { useState } from 'react'

const quotes = [
  { name: 'Alan Crew', role: 'Partner at XYZ Co.' },
  { name: 'Jean Doe', role: 'Partner at XYZ Co.' },
  { name: 'Jessica Smith', role: 'Founder at Smith & Sons' },
] as const

/**
 * Testimonials — a React island: the `#` quote slider. Prev/next circles
 * wrap around three quotes and the live counter shows "n / 3" — state
 * static markup cannot provide. The heading stays static `.astro`
 * around it.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const quote = quotes[index]!

  const previous = () => setIndex((i) => (i - 1 + quotes.length) % quotes.length)
  const next = () => setIndex((i) => (i + 1) % quotes.length)

  return (
    <figure className="mt-12 rounded-[5px] border border-black/5 bg-white p-8 dark:border-white/10 dark:bg-gray-900 sm:p-12">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto h-8 w-8 text-brand"
        aria-hidden="true"
      >
        {/* lucide Quote */}
        <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
        <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
      </svg>
      <blockquote className="mt-6 leading-relaxed text-mist dark:text-gray-400">
        “Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
        there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the
        Semantics, a large language ocean.”
      </blockquote>
      <figcaption className="mt-6">
        <h3 className="font-display text-base font-bold uppercase text-ink dark:text-white">
          {quote.name}
        </h3>
        <p className="mt-1 text-sm text-mist dark:text-gray-400">{quote.role}</p>
      </figcaption>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={previous}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-brand hover:text-brand dark:border-white/20 dark:text-white dark:hover:border-brand dark:hover:text-brand"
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
        <span className="text-sm font-semibold text-mist dark:text-gray-400">
          {index + 1} / {quotes.length}
        </span>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={next}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-brand hover:text-brand dark:border-white/20 dark:text-white dark:hover:border-brand dark:hover:text-brand"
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
    </figure>
  )
}
