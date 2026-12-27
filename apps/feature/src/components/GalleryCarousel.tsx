import { useState } from 'react'
import { Glyph } from './Glyph'
import { chevronLeftPaths, chevronRightPaths } from './glyphs'

const gallerySeeds = ['feature-blog-1a', 'feature-blog-1b'] as const

/**
 * GalleryCarousel island (`client:load`) — entry 1's two-image gallery.
 * The reference wires a prev/next carousel here; the static export ships
 * the first image with both round controls (they wrap around).
 */
export function GalleryCarousel() {
  const [index, setIndex] = useState(0)

  return (
    <div className="relative h-[400px]">
      <img
        src={`https://picsum.photos/seed/${gallerySeeds[index]}/900/400`}
        alt=""
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-between px-3">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => setIndex((index - 1 + gallerySeeds.length) % gallerySeeds.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-brand-500"
        >
          <Glyph entries={chevronLeftPaths} className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => setIndex((index + 1) % gallerySeeds.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-brand-500"
        >
          <Glyph entries={chevronRightPaths} className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default GalleryCarousel
