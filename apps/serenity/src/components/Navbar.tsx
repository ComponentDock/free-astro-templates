import { useEffect, useState } from 'react'
import Glyph from './Glyph'
import { menuPaths, moonPaths, sunCircles, sunPaths, xPaths } from './glyphs'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Specialists', href: '#therapies' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * Navbar — the sticky top bar (island, `client:load`): the "Serenity."
 * wordmark (aria-label "Serenity home") → `#home`, the seven desktop
 * links (`hidden` below lg), the dark-mode toggle (Moon ↔ Sun glyph —
 * the reference persists `serenity-theme` in localStorage and flips the
 * `.dark` class on `<html>`) and the `lg:hidden` menu button (Menu ↔ X,
 * aria-expanded reflecting state) whose `aria-label="Mobile"` drawer
 * renders only while open (client-only, never in the exported HTML).
 * The localStorage read in the state initializer is guarded so the
 * server render ships the light state — the browser-side initializer
 * then restores a persisted choice exactly like the reference. No
 * Escape handler in the reference.
 */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('serenity-theme') === 'dark',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('serenity-theme', dark ? 'dark' : 'light')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur transition-colors dark:border-gray-800 dark:bg-gray-950/95">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a
          href="#home"
          aria-label="Serenity home"
          className="font-display text-2xl text-ink transition-colors hover:text-brand dark:text-white"
        >
          Serenity<span className="text-brand">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/70 transition-colors hover:text-brand dark:text-white/70 dark:hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDark((current) => !current)}
            aria-label="Toggle dark mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/80 transition-colors hover:border-brand hover:text-brand dark:border-gray-700 dark:text-white/80"
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-4 w-4" />
            ) : (
              <Glyph paths={moonPaths} className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label="Toggle mobile menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/80 transition-colors lg:hidden dark:border-gray-700 dark:text-white/80"
          >
            {open ? (
              <Glyph paths={xPaths} className="h-5 w-5" />
            ) : (
              <Glyph paths={menuPaths} className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-line bg-white px-4 py-3 lg:hidden dark:border-gray-800 dark:bg-gray-950"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-brand dark:text-white/80"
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
