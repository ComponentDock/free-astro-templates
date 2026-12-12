import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'

const screens = [
  { name: 'Pitchly app screen 1', seed: 'pitchly-screen-1' },
  { name: 'Pitchly app screen 2', seed: 'pitchly-screen-2' },
  { name: 'Pitchly app screen 3', seed: 'pitchly-screen-3' },
  { name: 'Pitchly app screen 4', seed: 'pitchly-screen-4' },
  { name: 'Pitchly app screen 5', seed: 'pitchly-screen-5' },
] as const

/**
 * Phone-screen preview — the hero's React island: the frame, photo, blurb
 * and watch-video link around it are static `.astro` markup. Five seeded
 * screens rotate via prev/next chevrons (wrapping both ways) and dots.
 */
export default function HeroScreens() {
  const [index, setIndex] = useState(0)
  const count = screens.length

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="rounded-3xl border-8 border-gray-800 bg-gray-900 p-2 shadow-2xl">
        {screens.map((screen, i) =>
          i === index ? (
            <img
              key={screen.seed}
              src={`https://picsum.photos/seed/${screen.seed}/360/640`}
              alt={screen.name}
              className="aspect-[9/16] w-full rounded-2xl object-cover"
            />
          ) : null,
        )}
      </div>

      <button
        type="button"
        onClick={() => setIndex((i) => (i - 1 + count) % count)}
        aria-label="Previous screen"
        className="absolute -left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white hover:text-primary-600"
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
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => setIndex((i) => (i + 1) % count)}
        aria-label="Next screen"
        className="absolute -right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white hover:text-primary-600"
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
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="mt-5 flex justify-center gap-2">
        {screens.map((screen, i) => (
          <button
            key={screen.seed}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to screen ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
            className={cn(
              'h-2.5 w-2.5 rounded-full transition-colors',
              i === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70',
            )}
          />
        ))}
      </div>
    </div>
  )
}
