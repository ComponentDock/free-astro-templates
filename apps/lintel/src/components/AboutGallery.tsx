import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'

const images = [
  { seed: 'lintel-about-1', alt: 'Architectural interior view one' },
  { seed: 'lintel-about-2', alt: 'Architectural interior view two' },
  { seed: 'lintel-about-3', alt: 'Architectural interior view three' },
] as const

/**
 * AboutGallery — a React island: the 16:10 photo stack with prev/next
 * chevrons and dots — behaviour static markup cannot provide. The about
 * text card around it is static `.astro`.
 */
export default function AboutGallery() {
  const [index, setIndex] = useState(0)

  function goTo(next: number) {
    setIndex((next + images.length) % images.length)
  }

  return (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-slate">
        {images.map((image, i) => (
          <img
            key={image.seed}
            src={`https://picsum.photos/seed/${image.seed}/960/600`}
            alt={image.alt}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              i === index ? 'opacity-100' : 'opacity-0',
            )}
            aria-hidden={i !== index}
            loading="lazy"
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous about photo"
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
          {images.map((image, i) => (
            <button
              key={image.seed}
              type="button"
              aria-label={`Go to about photo ${i + 1}`}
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
          aria-label="Next about photo"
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
    </>
  )
}
