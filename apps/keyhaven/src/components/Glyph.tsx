/**
 * Glyph — inline lucide geometry (paths + optional lines / circles / rects)
 * as an SVG for the React islands. No icon package ships; the geometries are
 * extracted from the reference repo's lucide-react icon modules. The Navbar
 * island needs Building2 / Menu / X / Moon / Sun and the Hero island needs
 * MapPin / Building2 / DollarSign / Search, so paths + lines + circles +
 * rects cover the whole island surface.
 */
export interface GlyphProps {
  paths?: readonly string[]
  lines?: readonly { x1: number; y1: number; x2: number; y2: number }[]
  circles?: readonly { cx: number; cy: number; r: number; fill?: string }[]
  rects?: readonly {
    x: number
    y: number
    width: number
    height: number
    rx?: number
  }[]
  className?: string
}

export function Glyph({
  paths = [],
  lines = [],
  circles = [],
  rects = [],
  className = 'h-5 w-5',
}: GlyphProps) {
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
      {lines.map((line) => (
        <line
          key={`${line.x1}-${line.y1}-${line.x2}-${line.y2}`}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
        />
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
      {rects.map((rect) => (
        <rect
          key={`${rect.x}-${rect.y}`}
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
