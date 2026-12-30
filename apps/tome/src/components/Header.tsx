import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { brandName, menuCloseLabel, menuOpenLabel } from '../data'
import { SlideOutNav } from './SlideOutNav'

/**
 * Fixed header bar + slide-out panel. They ship as ONE island because
 * they share the menu open state (the reference's App owns that state).
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="flex items-center justify-between px-6 py-6 lg:px-12">
          <a
            href="#top"
            aria-label={brandName}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            <span className="font-sans text-xl font-normal uppercase tracking-[5px] text-white drop-shadow-md">
              {brandName}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? menuCloseLabel : menuOpenLabel}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full bg-white/90 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            <span
              className={cn(
                'h-[2px] w-6 bg-black transition-transform duration-300',
                menuOpen && 'translate-y-[7px] rotate-45',
              )}
            />
            <span
              className={cn(
                'h-[2px] w-6 bg-black transition-opacity duration-300',
                menuOpen && 'opacity-0',
              )}
            />
            <span
              className={cn(
                'h-[2px] w-6 bg-black transition-transform duration-300',
                menuOpen && '-translate-y-[7px] -rotate-45',
              )}
            />
          </button>
        </div>
      </header>
      <SlideOutNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

export default Header
