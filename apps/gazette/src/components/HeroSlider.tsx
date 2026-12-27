import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { heroSlides } from '../data'

const SLIDE_INTERVAL_MS = 5000

/**
 * HeroSlider island (`client:load`) — the 500px featured-post slider:
 * cover photo with a 30% → 40% black overlay, chip/meta/headline/excerpt
 * confined to the left half, prev/next chevrons, dots (active = brand
 * blue) and the 5s autoplay. The static photo-card grid below it ships as
 * `PhotoCards.astro`.
 */
export function HeroSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = window.setInterval(
      () => setActive((current) => (current + 1) % heroSlides.length),
      SLIDE_INTERVAL_MS,
    )
    return () => window.clearInterval(id)
  }, [])

  const goTo = (index: number) => setActive(index)
  const previous = () =>
    setActive((current) => (current - 1 + heroSlides.length) % heroSlides.length)
  const next = () => setActive((current) => (current + 1) % heroSlides.length)

  const slide = heroSlides[active]!

  return (
    <div className="relative h-[500px] overflow-hidden">
      <a
        href="#home"
        className="group relative block h-full w-full bg-cover bg-center"
        style={{ backgroundImage: `url(https://picsum.photos/seed/${slide.seed}/1200/500)` }}
      >
        <span
          className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40"
          aria-hidden="true"
        />
        <span className="relative z-10 flex h-full max-w-[50%] flex-col items-start justify-center p-[30px]">
          <span className="rounded bg-brand px-2 py-0.5 text-xs font-medium uppercase text-white">
            {slide.category}
          </span>
          <span className="mt-4 flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-white">
            {slide.date}
            <span className="flex items-center gap-1">
              {/* lucide MessageCircle */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
              </svg>
              {slide.comments}
            </span>
          </span>
          <span className="mt-4 font-sans text-3xl font-bold leading-tight text-white lg:text-4xl">
            {slide.title}
          </span>
          <span className="mt-4 text-sm leading-relaxed text-white/90">{slide.excerpt}</span>
        </span>
      </a>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={previous}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 text-white/80 transition-colors hover:text-white"
      >
        {/* lucide ChevronLeft */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-9 w-9"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6"></path>
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={next}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 text-white/80 transition-colors hover:text-white"
      >
        {/* lucide ChevronRight */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-9 w-9"
          aria-hidden="true"
        >
          <path d="m9 18 6-6-6-6"></path>
        </svg>
      </button>

      <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2">
        {heroSlides.map((item, index) => (
          <button
            key={item.seed}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => goTo(index)}
            className={cn(
              'h-[10px] w-[10px] rounded-full border-2 border-white/50',
              index === active && 'border-transparent bg-brand',
            )}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSlider
