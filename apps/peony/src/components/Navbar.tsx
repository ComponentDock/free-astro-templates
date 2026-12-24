import { useEffect, useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { menuPaths, xPaths } from './glyphs'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * Navbar — the sticky top bar (island): the "Peony." wordmark → `#home`,
 * the desktop nav (`aria-label="Primary"`, hidden below lg) with six
 * section links, the shared ui ButtonLink "Book Now" pill → `#booking`
 * (hidden below md), the TEXT dark-mode toggle (`☾`/`☀` — the reference
 * persists NOTHING: no localStorage, no head script, the class flips on
 * `<html>` for the session and unmount restores the light default) and
 * the `lg:hidden` menu button (aria-label "Open menu"/"Close menu",
 * aria-expanded reflecting state, Menu ↔ X glyph) whose `aria-label=
 * "Mobile"` nav renders only while open (the reference conditionally
 * renders it — client-only, never in the exported HTML). No Escape
 * handler in the reference.
 */
export function Navbar() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-50 border-b border-plum/10 bg-white/90 backdrop-blur transition-colors dark:border-white/10 dark:bg-gray-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a
          href="#home"
          className="font-script text-2xl leading-none text-plum transition-colors hover:text-brand dark:text-white"
        >
          Peony<span className="text-brand">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                'px-3 py-2 text-sm font-medium uppercase tracking-wide text-plum/70 transition-colors hover:text-brand dark:text-white/70',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href="#booking"
            className="hidden rounded-full bg-brand px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-dark md:inline-flex"
          >
            Book Now
          </ButtonLink>

          <button
            type="button"
            onClick={() => setDark((current) => !current)}
            aria-label="Toggle dark mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-plum/20 text-plum/80 transition-colors hover:border-brand hover:text-brand dark:border-white/20 dark:text-white/80"
          >
            {dark ? '☀' : '☾'}
          </button>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-plum/20 text-plum/80 lg:hidden dark:border-white/20 dark:text-white/80"
          >
            {open ? (
              <Glyph paths={xPaths} className="h-5 w-5" />
            ) : (
              <Glyph paths={menuPaths} className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-plum/10 bg-white/95 px-4 py-3 lg:hidden dark:border-white/10 dark:bg-gray-950/95"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium uppercase tracking-wide text-plum/70 transition-colors hover:text-brand dark:text-white/70"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
