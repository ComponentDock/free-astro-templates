/**
 * Glyph — inline lucide geometry (paths + optional circles/rects) as an SVG
 * for the React islands. No icon package ships; the geometries are extracted
 * from the reference repo's lucide-react icon modules. This app's islands
 * need Menu / X (Navbar) and CalendarCheck / CheckCircle2 (Appointment) —
 * the CalendarCheck body is a rect and the CheckCircle2 ring is a circle, so
 * the rects AND circles branches are both live in island markup. Geometry
 * values are strings exactly as lucide writes them.
 */
export interface GlyphProps {
  paths?: readonly string[]
  circles?: readonly { cx: string; cy: string; r: string; fill?: string }[]
  rects?: readonly { x: string; y: string; width: string; height: string; rx?: string }[]
  className?: string
}

export function Glyph({ paths = [], circles = [], rects = [], className = 'h-5 w-5' }: GlyphProps) {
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
          key={`${circle.cx},${circle.cy}`}
          cx={circle.cx}
          cy={circle.cy}
          r={circle.r}
          fill={circle.fill ?? 'none'}
        />
      ))}
      {rects.map((rect) => (
        <rect
          key={`${rect.x},${rect.y}`}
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
