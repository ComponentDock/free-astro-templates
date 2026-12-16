import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'

const quotes = [
  {
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus totam sit delectus earum facere ex ea sunt, eos?',
    name: 'Mike Dorney',
    role: 'CEO and Co-Founder',
  },
  {
    text: 'Eligendi earum ad perferendis dolores, dolor quas. Ullam in, eaque mollitia suscipit id aspernatur rerum!',
    name: 'James Smith',
    role: 'CEO and Co-Founder',
  },
  {
    text: 'Officia, eius omnis rem non quis eos excepturi cumque sequi pariatur eaque quasi nihil dicta tempore voluptate culpa.',
    name: 'Mike Dorney',
    role: 'CEO and Co-Founder',
  },
] as const

/**
 * Testimonials — a React island: the Quote circle above a three-quote
 * carousel with prev/next chevrons and dots — every line of this band
 * changes with the active quote, so it ships whole with `client:load`.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0)

  function goTo(next: number) {
    setIndex((next + quotes.length) % quotes.length)
  }

  return (
    <section id="testimonials" className="bg-paper py-20 dark:bg-gray-950 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden="true"
          >
            {/* lucide Quote */}
            <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
            <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
          </svg>
        </div>

        <blockquote className="mt-8">
          <p className="text-lg leading-relaxed text-ink dark:text-white">{quotes[index]!.text}</p>
          <cite className="mt-6 block not-italic">
            <span className="font-bold text-ink dark:text-white">{quotes[index]!.name}</span>
            {' — '}
            <span className="text-sm text-mist dark:text-white/60">{quotes[index]!.role}</span>
          </cite>
        </blockquote>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous quote"
            onClick={() => goTo(index - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-none border border-slate/20 text-slate transition-colors hover:bg-brand hover:text-white"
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
          <div className="flex items-center gap-2">
            {quotes.map((quote, i) => (
              <button
                key={quote.name + i}
                type="button"
                aria-label={`Go to quote ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={cn(
                  'h-2.5 w-2.5 rounded-full transition-colors',
                  i === index ? 'bg-brand' : 'bg-slate/30 hover:bg-slate/60',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next quote"
            onClick={() => goTo(index + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-none border border-slate/20 text-slate transition-colors hover:bg-brand hover:text-white"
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
      </div>
    </section>
  )
}
