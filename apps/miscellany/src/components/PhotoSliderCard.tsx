import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { sliderCardLabel, sliderNextLabel, sliderPrevLabel } from '../data'

const picsum = (seed: string, width: number, height: number) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`

const sliderPhotos = Array.from({ length: 6 }, (_, i) => `miscellany-slider-${i + 1}`)

/**
 * The one interactive blog card: a photo carousel with wrapping
 * prev/next controls. The rest of the grid is static `.astro` markup —
 * this island hydrates with `client:load` from `BlogSection.astro`.
 */
export function PhotoSliderCard() {
  const [photo, setPhoto] = useState(0)
  const prev = () =>
    setPhoto((current) => (current - 1 + sliderPhotos.length) % sliderPhotos.length)
  const next = () => setPhoto((current) => (current + 1) % sliderPhotos.length)

  return (
    <div aria-label={sliderCardLabel} className="relative">
      <img
        src={picsum(sliderPhotos[photo]!, 800, 500)}
        alt={`Slide photo ${photo + 1}`}
        loading="lazy"
        className="h-64 w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
      <button
        type="button"
        aria-label={sliderPrevLabel}
        onClick={prev}
        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-heading shadow transition-colors hover:bg-brand hover:text-white"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={sliderNextLabel}
        onClick={next}
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-heading shadow transition-colors hover:bg-brand hover:text-white"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}

export default PhotoSliderCard
