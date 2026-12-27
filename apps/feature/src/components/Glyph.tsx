import type { GlyphEntry } from './glyphs'

/**
 * Glyph — inline lucide geometry (paths / rect / circle) as an SVG for the
 * React islands. No icon package ships; the geometries are extracted from the
 * reference repo's lucide-react icon modules and shared with the static bands
 * through `glyphs.ts`. The islands need moon/sun (Navbar), chevron-left /
 * chevron-right + sparkle (HeroSlider), chevron-left/right (GalleryCarousel)
 * and arrow-up (BackToTop); everything else renders from `Icon.astro` in the
 * static bands.
 */
export interface GlyphProps {
  entries: readonly GlyphEntry[]
  className?: string
  strokeWidth?: number
}

export function Glyph({ entries, className = 'h-5 w-5', strokeWidth = 2 }: GlyphProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {entries.map((entry) =>
        'd' in entry ? (
          <path key={entry.d} d={entry.d} />
        ) : entry.tag === 'rect' ? (
          <rect key="rect" {...entry.attrs} />
        ) : (
          <circle key={`circle-${entry.attrs.cx}-${entry.attrs.cy}`} {...entry.attrs} />
        ),
      )}
    </svg>
  )
}

export default Glyph
