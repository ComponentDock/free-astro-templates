/**
 * Glyph — inline lucide geometry (paths + optional rects) as an SVG for
 * the React islands. No icon package ships; the geometries are extracted
 * from the reference repo's lucide-react icon modules. This app's island
 * glyphs are Menu / X (Navbar, paths), Calendar (the appointment select —
 * the rect body is live in island markup) and Send (newsletter submit,
 * paths). Geometry values are strings exactly as lucide writes them; the
 * static bands render circles/rects through Icon.astro instead.
 */
export interface GlyphProps {
  paths?: readonly string[]
  rects?: readonly { x: string; y: string; width: string; height: string; rx?: string }[]
  className?: string
}

export function Glyph({ paths = [], rects = [], className = 'h-5 w-5' }: GlyphProps) {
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
      {rects.map((rect) => (
        <rect
          key={`${rect.x}:${rect.y}:${rect.width}:${rect.height}`}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          rx={rect.rx}
        />
      ))}
    </svg>
  )
}

export default Glyph
