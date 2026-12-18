/**
 * Glyph — inline lucide geometry (paths + optional circles / rects) as an
 * SVG for the React islands. No icon package ships; the geometries are
 * extracted from the reference repo's lucide-react icon modules. The
 * Navbar island needs Camera / Menu / X / Moon / Sun, Testimonials needs
 * Quote / ChevronLeft / ChevronRight, Faq needs Plus, Contact needs Phone /
 * Mail / MapPin, BeforeAfter needs ChevronsLeftRight and BackToTop needs
 * ArrowUp, so paths + circles + rects cover the whole surface.
 */
export interface GlyphProps {
  paths?: readonly string[]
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

export function Glyph({ paths = [], circles = [], rects = [], className = 'h-5 w-5' }: GlyphProps) {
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
