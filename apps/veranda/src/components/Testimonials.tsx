import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../content'
import { useReducedMotion } from '../lib/motion'

const AUTOPLAY_MS = 5000

/** 3 cards at `lg`, 2 at `sm`, 1 below — the reference's per-view ladder. */
function perViewFor(width: number): number {
  if (width >= 1024) {
    return 3
  }
  return width >= 640 ? 2 : 1
}

function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      className="h-4 w-4 fill-primary-400 text-primary-400"
      aria-hidden="true"
    >
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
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
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

/**
 * Three quotes in a carousel. Slides are sized in percent, so no layout
 * measurement is needed: the track translates by one page of `100 / perView`
 * percent. Arrows appear only when a page exists to move to, autoplay is 5 s
 * and hover-paused, and reduced motion never starts it. The whole band is one
 * island: index, per-view, autoplay and pause are all state, so the
 * pill/heading/lede ship inside it too.
 */
export default function Testimonials() {
  const [page, setPage] = useState(0)
  const [paused, setPaused] = useState(false)
  /* Cards per view starts at the desktop count so the server render and the
     first client render agree (the build has no viewport); the mount effect
     corrects it to the real one and resets the page, like the reference's
     resize handler. */
  const [perView, setPerView] = useState(3)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onResize = () => {
      setPerView(perViewFor(window.innerWidth))
      setPage(0)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const pages = Math.ceil(TESTIMONIALS.length / perView)

  useEffect(() => {
    if (reduced || paused || pages < 2) {
      return
    }
    const timer = setTimeout(() => {
      setPage((current) => (current + 1) % pages)
    }, AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [page, paused, pages, reduced])

  return (
    <section id="testimonials" className="scroll-mt-24 bg-gray-50 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700">
            Why people stay
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Small enough to be known, big enough to be useful
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Three members on what the nine dollars actually buys.
          </p>
        </div>

        <div
          data-testid="carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mt-12"
        >
          <div className="overflow-hidden">
            <ul
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${page * (100 / perView)}%)` }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <li
                  key={testimonial.name}
                  className="flex-none px-3"
                  style={{ width: `${100 / perView}%` }}
                >
                  <figure className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-soft">
                    <div role="img" aria-label="Five out of five stars" className="flex gap-1">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <StarIcon key={star} />
                      ))}
                    </div>
                    <blockquote className="mt-5 flex-1 text-lg font-medium text-gray-900">
                      {testimonial.quote}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-600"
                      >
                        {testimonial.initials}
                      </span>
                      <span>
                        <span className="block text-base font-semibold text-gray-900">
                          {testimonial.name}
                        </span>
                        <span className="block text-sm text-gray-500">{testimonial.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          {pages > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous testimonials"
                onClick={() => setPage((current) => (current - 1 + pages) % pages)}
                className="absolute top-1/2 -left-4 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:text-primary-600 sm:flex"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                onClick={() => setPage((current) => (current + 1) % pages)}
                className="absolute top-1/2 -right-4 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:text-primary-600 sm:flex"
              >
                <ChevronRightIcon />
              </button>
            </>
          ) : null}

          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: pages }, (_unused, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to testimonial page ${index + 1}`}
                aria-current={page === index ? 'true' : undefined}
                onClick={() => setPage(index)}
                className={`h-2.5 rounded-full transition-all${
                  page === index ? ' w-8 bg-primary-600' : ' w-2.5 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
