import { brandPaths, type BrandName } from './brand-paths'

interface BrandIconProps {
  name: BrandName
  className?: string
}

/** Inline SVG brand icon (the design's social glyphs) — island-side copy. */
export function BrandIcon({ name, className = 'h-5 w-5' }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  )
}

export default BrandIcon
