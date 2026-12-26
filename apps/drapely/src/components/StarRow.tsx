import { cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { starPaths } from './glyphs'

/** StarRow — five-star rating row (island-side); stars past the value are
 *  dimmed. The static product tiles render the same row in `Icon.astro`. */
export interface StarRowProps {
  /** Filled stars, 1–5. */
  value: number
}

export function StarRow({ value }: StarRowProps) {
  return (
    <div
      role="img"
      aria-label={`Rated ${value} out of 5`}
      className="mt-2 flex items-center gap-1 text-star"
    >
      {[0, 1, 2, 3, 4].map((position) => (
        <Glyph
          key={position}
          paths={starPaths}
          className={cn('h-4 w-4', position < value ? 'fill-current' : 'opacity-30')}
        />
      ))}
    </div>
  )
}

export default StarRow
