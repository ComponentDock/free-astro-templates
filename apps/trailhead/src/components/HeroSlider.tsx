import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  chipColors,
  heroLabel,
  heroSlides,
  imgUrl,
  nextSlideLabel,
  previousSlideLabel,
} from '../data'

/**
 * HeroSlider island (`client:load`) — the reference's only carousel
 * behaviour: prev/next wrap-around over the two SSR'd slides (the
 * export ships slide 1 visible, slide 2 `hidden`). Hover states are
 * pure CSS; the arrows are 50px circles at the section edges.
 */
export default function HeroSlider() {
  const [index, setIndex] = useState(0)

  const showPrevious = () => setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)
  const showNext = () => setIndex((i) => (i + 1) % heroSlides.length)

  return (
    <section id="home" className="relative" aria-label={heroLabel}>
      {heroSlides.map((slide, i) => (
        <div
          key={slide.seed}
          className={
            'relative transition-opacity duration-700 ' + (i === index ? 'block' : 'hidden')
          }
        >
          <img
            src={imgUrl(slide.seed, 1600, 800)}
            alt=""
            className="h-[420px] w-full object-cover sm:h-[560px]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
              <div className="max-w-xl">
                <span
                  className={
                    'inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white ' +
                    chipColors[slide.category]
                  }
                >
                  {slide.chipLabel}
                </span>
                <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-white sm:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-4 flex items-center gap-2 text-[13px] text-white">
                  <span className="flex h-[30px] w-[30px] items-center justify-center overflow-hidden rounded-full border border-white/40">
                    <img
                      src={imgUrl(`${slide.seed}-avatar`, 60, 60)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </span>
                  {slide.author} &ndash; {slide.date}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={showPrevious}
        aria-label={previousSlideLabel}
        className="absolute left-2.5 top-1/2 z-10 flex h-[50px] w-[50px] -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={showNext}
        aria-label={nextSlideLabel}
        className="absolute right-2.5 top-1/2 z-10 flex h-[50px] w-[50px] -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black"
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>
    </section>
  )
}
