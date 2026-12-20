import type { SVGProps } from 'react'

/**
 * Glyph — inline lucide geometry (paths + optional circles + optional rects)
 * as an SVG for the React islands. No icon package ships; the geometries are
 * extracted from the reference repo's lucide-react icon modules. The islands
 * need Sparkles / Moon / Sun / Menu / X (Navbar), Play (Hero), Star /
 * ChevronLeft / ChevronRight (Testimonials), ChevronDown (Faq), ArrowUp
 * (BackToTop) and X (Gallery lightbox), so the paths and circles branches are
 * live (the rects branch ships for the Gift geometry parity with Icon.astro).
 * Geometry values are strings exactly as lucide writes them.
 */
export interface GlyphProps extends Omit<SVGProps<SVGSVGElement>, 'paths'> {
  paths?: readonly string[]
  circles?: readonly { cx: string; cy: string; r: string; fill?: string }[]
  rects?: readonly {
    width: string
    height: string
    x: string
    y: string
    rx?: string
    ry?: string
  }[]
  className?: string
}

export function Glyph({
  paths = [],
  circles = [],
  rects = [],
  className = 'h-5 w-5',
  ...rest
}: GlyphProps) {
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
      {...rest}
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
      {rects.map((rect) => (
        <rect
          key={`${rect.x}:${rect.y}`}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          rx={rect.rx}
          ry={rect.ry}
        />
      ))}
    </svg>
  )
}

export default Glyph
