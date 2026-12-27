import { useState } from 'react'
import { Glyph } from './Glyph'
import { chevronLeftPaths, chevronRightPaths } from './glyphs'
import type { EventItem, Story, Video } from '../data'

interface PostCarouselBase {
  title: string
  prevLabel: string
  nextLabel: string
}

/**
 * Props are a discriminated union on `kind` instead of the React
 * reference's `renderItem` callback — island props must be JSON-
 * serialisable, so functions cannot cross the boundary. The row markup
 * per kind (story / video / event) is rendered here; layout, copy and
 * the 2-visible wrap-around cycling are unchanged.
 */
type PostCarouselProps =
  | (PostCarouselBase & { kind: 'story'; items: readonly Story[] })
  | (PostCarouselBase & { kind: 'video'; items: readonly Video[] })
  | (PostCarouselBase & { kind: 'event'; items: readonly EventItem[] })

/**
 * PostCarousel island (`client:load`, mounted THREE times in the sidebar
 * — Top Stories, Newest Videos, Future Events) — 2 rows visible at a
 * time, the round prev/next chevrons cycle the window with wrap-around.
 */
export function PostCarousel(props: PostCarouselProps) {
  const { kind, title, items, prevLabel, nextLabel } = props
  const [start, setStart] = useState(0)
  const count = Math.min(2, items.length)

  const goPrev = () => setStart((current) => (current - 1 + items.length) % items.length)
  const goNext = () => setStart((current) => (current + 1) % items.length)

  const visible = Array.from({ length: count }, (_, i) => items[(start + i) % items.length]!)

  return (
    <div className="mb-12 last:mb-0">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold text-black dark:text-white">{title}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={prevLabel}
            onClick={goPrev}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-black transition-colors hover:bg-white dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
          >
            <Glyph entries={chevronLeftPaths} className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={nextLabel}
            onClick={goNext}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-black transition-colors hover:bg-white dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
          >
            <Glyph entries={chevronRightPaths} className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-8 space-y-6">
        {visible.map((item, i) => (
          <div key={`${title}-${i}`}>
            {kind === 'story' ? (
              <div className="flex items-start gap-5">
                <img
                  src={(item as Story).image}
                  alt=""
                  className="h-16 w-24 shrink-0 rounded object-cover"
                />
                <div className="min-w-0">
                  <a
                    href="#"
                    className="line-clamp-2 font-sans text-sm font-medium leading-[1.285] text-black transition-colors hover:text-pill dark:text-white"
                  >
                    {(item as Story).title}
                  </a>
                  <p className="mt-1 font-display text-xs font-medium text-muted">
                    {(item as Story).author} · {(item as Story).date}
                  </p>
                </div>
              </div>
            ) : kind === 'video' ? (
              <div className="flex items-start gap-5">
                <img
                  src={(item as Video).image}
                  alt=""
                  className="h-16 w-24 shrink-0 rounded object-cover"
                />
                <div className="min-w-0">
                  <a
                    href="#"
                    className="line-clamp-2 font-sans text-sm font-medium leading-[1.285] text-black transition-colors hover:text-pill dark:text-white"
                  >
                    {(item as Video).title}
                  </a>
                  <p className="mt-1 font-display text-xs font-medium text-muted">
                    {(item as Video).views} views · {(item as Video).date}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-5">
                <span className="flex h-[70px] w-[70px] shrink-0 flex-col items-center justify-center bg-white dark:bg-gray-800">
                  <span className="font-display text-4xl leading-none font-extrabold text-black/15 dark:text-white/15">
                    {(item as EventItem).day}
                  </span>
                  <span className="mt-1 font-display text-xs font-medium uppercase tracking-wide text-black/40 dark:text-white/40">
                    {(item as EventItem).month}
                  </span>
                </span>
                <a
                  href="#"
                  className="line-clamp-2 pt-1 font-sans text-sm font-medium leading-[1.285] text-black transition-colors hover:text-pill dark:text-white"
                >
                  {(item as EventItem).title}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PostCarousel
