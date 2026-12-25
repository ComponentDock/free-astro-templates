/** Glyph — inline lucide geometry (paths + circles) as an SVG for the
 * React island. No icon package ships; the geometries are extracted from
 * the reference repo's lucide-react icon modules. This app's island glyph
 * set is Moon / Sun (the dark toggle — Sun carries a circle body) and
 * Menu / X (the Navbar drawer). Static bands render rects through
 * Icon.astro. Geometry values are strings exactly as lucide writes them.
 */
export interface GlyphProps {
  paths?: readonly string[]
  circles?: readonly { cx: string; cy: string; r: string; fill?: string }[]
  className?: string
}

export function Glyph({ paths = [], circles = [], className = 'h-5 w-5' }: GlyphProps) {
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
      {circles.map((circle) => (
        <circle
          key={`${circle.cx}:${circle.cy}`}
          cx={circle.cx}
          cy={circle.cy}
          r={circle.r}
          fill={circle.fill ?? 'none'}
        />
      ))}
    </svg>
  )
}

export default Glyph
