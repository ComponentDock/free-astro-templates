import type { SVGProps } from 'react'

/**
 * Glyph — inline lucide geometry (paths + optional circles) as an SVG for the
 * React islands. No icon package ships; the geometries are extracted from the
 * reference repo's lucide-react icon modules (Church / Menu / X / Moon / Sun
 * for the Navbar island). Geometry values are strings exactly as lucide
 * writes them. `rects` is intentionally absent: no island glyph here uses a
 * rectangle (the Calendar/Mail rects live in static `.astro` bands).
 */
export interface GlyphProps extends Omit<SVGProps<SVGSVGElement>, 'paths'> {
  paths?: readonly string[]
  circles?: readonly { cx: string; cy: string; r: string; fill?: string }[]
  className?: string
}

export function Glyph({ paths = [], circles = [], className = 'h-5 w-5', ...rest }: GlyphProps) {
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
    </svg>
  )
}

export default Glyph
