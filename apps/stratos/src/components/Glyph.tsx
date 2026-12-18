/**
 * Glyph — inline lucide geometry (paths + optional circles) as an SVG for
 * the React islands. No icon package ships; the geometries are extracted
 * from the reference repo's lucide-react icon modules. The navbar/FAQ
 * islands only need Cloud / Moon / Sun / ChevronDown, so paths + circles
 * are the whole surface.
 */
export interface GlyphProps {
  paths?: readonly string[]
  circles?: readonly { cx: number; cy: number; r: number; fill?: string }[]
  className?: string
}

export function Glyph({ paths = [], circles = [], className = 'h-5 w-5' }: GlyphProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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
          key={`${circle.cx}-${circle.cy}-${circle.r}`}
          cx={circle.cx}
          cy={circle.cy}
          r={circle.r}
          fill={circle.fill ?? 'none'}
        />
      ))}
    </svg>
  )
}
