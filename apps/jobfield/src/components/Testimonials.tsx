import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

interface Testimonial {
  quote: string
  name: string
  role: string
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'I found my dream job as a Senior Engineer at a top startup within two weeks of joining. The job alerts matched my profile perfectly and the application process took minutes.',
    name: 'Sarah Mitchell',
    role: 'Senior Engineer, TechFlow',
    avatar: 'https://picsum.photos/seed/jobfield-13/100/100',
  },
  {
    quote:
      'Jobfield has transformed our recruitment process. We posted a role on Monday and had 40 qualified applicants by Friday. The candidate matching is incredible.',
    name: 'James Chen',
    role: 'HR Director, DataVault',
    avatar: 'https://picsum.photos/seed/jobfield-14/100/100',
  },
  {
    quote:
      'The salary transparency and honest job descriptions made all the difference. I knew exactly what to expect before I even applied.',
    name: 'Amara Okafor',
    role: 'Product Designer',
    avatar: 'https://picsum.photos/seed/jobfield-15/100/100',
  },
  {
    quote:
      'As a hiring manager, I love how easy it is to review candidates. The pre-screened talent pool saved us weeks of manual filtering.',
    name: 'Elena Rodriguez',
    role: 'VP Engineering, CloudPeak',
    avatar: 'https://picsum.photos/seed/jobfield-16/100/100',
  },
]

const starPath =
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'
const chevronLeftPaths = ['m15 18-6-6 6-6']
const chevronRightPaths = ['m9 18 6-6-6-6']

/**
 * Testimonials — the whole `#testimonials` band as an island: a 4-slide
 * quote carousel with prev/next wrap-around and `aria-current` dots. SSR
 * ships the first quote with the five yellow stars.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = testimonials.length
  const current = testimonials[index % count]!

  const goTo = (next: number) => {
    setIndex(((next % count) + count) % count)
  }

  return (
    <section id="testimonials" className="bg-gray-50 py-20 lg:py-28 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
            Success Stories
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Real people, real careers, powered by Jobfield.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <figure className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12 dark:border-gray-800 dark:bg-gray-950">
            <div className="flex items-center justify-center gap-1" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }, (_, starIndex) => (
                <Glyph
                  key={starIndex}
                  paths={[starPath]}
                  className="h-5 w-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <blockquote className="mt-6 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              <img
                src={current.avatar}
                alt={`${current.name} portrait`}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold text-gray-900 dark:text-white">{current.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{current.role}</p>
              </div>
            </figcaption>
          </figure>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition-colors hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              <Glyph paths={chevronLeftPaths} className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, dotIndex) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  aria-current={dotIndex === index}
                  className={cn(
                    'h-2.5 w-2.5 rounded-full transition-colors',
                    dotIndex === index
                      ? 'bg-primary-600 dark:bg-primary-400'
                      : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600',
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition-colors hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              <Glyph paths={chevronRightPaths} className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
