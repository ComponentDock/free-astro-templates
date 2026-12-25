import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#editorial' },
  { label: 'Blog', href: '#editorial' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * Menu — the ONE island of this page (`client:load`): the transparent
 * header bar over the hero (logo "Pulp" + "Magazine" tagline + the
 * hamburger control) coupled to the fullscreen navigation overlay it
 * opens — near-black `rgba(0,0,0,0.99)` layer with a faint seeded photo,
 * scale-in reveal, the big display-font logo + tagline, the four links
 * (Home active in gold #f8b500) and the morphing-X close control. Both
 * halves share state, so both live here; the reference wires no other
 * behaviour, so Hero, EditorialList and Footer stay static `.astro`.
 * Opening locks `document.body` scroll and closing (or unmounting)
 * restores it — exactly like the reference. The server render ships the
 * overlay closed (`data-state="closed"`, `aria-hidden`, inert).
 */
export function Menu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) {
      return
    }
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-10 px-6 py-6 sm:px-10">
        <div className="flex items-start justify-between">
          <a href="#home" className="group">
            <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-white transition-colors group-hover:text-gold">
              Pulp
            </span>
            <span className="mt-1 block text-[11px] font-light uppercase tracking-[0.45em] text-white/80">
              Magazine
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="h-0.5 w-8 bg-white" />
            <span className="h-0.5 w-8 bg-white" />
            <span className="h-0.5 w-8 bg-white" />
          </button>
        </div>
      </header>

      <div
        data-state={open ? 'open' : 'closed'}
        aria-hidden={!open}
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.99)] transition-all duration-700 ease-out',
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0',
        )}
      >
        <img
          src="https://picsum.photos/seed/pulp-menu/1600/1000"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-black/30" />

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute right-6 top-6 flex h-10 w-10 flex-col items-center justify-center sm:right-10 sm:top-8"
        >
          <span className="absolute h-0.5 w-8 -rotate-45 bg-white transition-colors hover:bg-gold" />
          <span className="absolute h-0.5 w-8 rotate-45 bg-white transition-colors hover:bg-gold" />
        </button>

        <div className="relative px-6 text-center">
          <h2 className="font-display text-6xl uppercase tracking-wide text-white sm:text-7xl">
            Pulp
          </h2>
          <p className="mt-3 text-sm font-light uppercase tracking-[0.5em] text-white/80">
            Magazine
          </p>
          <nav aria-label="Overlay" className="mt-12 flex flex-col items-center gap-2">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'relative px-2 py-1.5 text-xs font-medium uppercase tracking-[0.35em] transition-colors hover:text-gold',
                  'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100',
                  index === 0 ? 'text-gold' : 'text-white',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}

export default Menu
