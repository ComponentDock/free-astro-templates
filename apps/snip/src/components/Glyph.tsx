/**
 * Glyph — inline lucide geometry (paths) as an SVG for the React islands.
 * No icon package ships; the geometries are extracted from the reference
 * repo's lucide-react icon modules. This app's islands need Menu / X
 * (Navbar) and ChevronLeft / ChevronRight (Hero slider) — all paths-only,
 * so the component ships no circles/rects branch (the circle and rect
 * bodies in this design live in the static bands, rendered by
 * `Icon.astro`). Geometry values are strings exactly as lucide writes them.
 */
export interface GlyphProps {
  paths?: readonly string[]
  className?: string
}

export function Glyph({ paths = [], className = 'h-5 w-5' }: GlyphProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export default Glyph
