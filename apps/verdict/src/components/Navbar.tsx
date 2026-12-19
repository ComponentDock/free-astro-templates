import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Navbar — sticky header island: the dark top contact bar (phone, email,
 * hours), the Shield tile + "Verdict" wordmark → `#home`, the five desktop
 * links (Home → `#home`, About → `#about`, Practice Areas → `#services`,
 * Attorneys → `#attorneys`, Contact → `#contact`), the Moon/Sun dark flip
 * that toggles `.dark` on `<html>` and persists to `verdict-dark`, the gold
 * "Free Consultation" pill → `#home`, and the hamburger + `#mobile-menu`
 * drawer (link and CTA clicks close it). The reference reads localStorage in
 * the initializer; it is guarded so the server render ships the light state.
 * lucide geometries (Phone / Mail / Clock / Shield / Menu / X / Moon / Sun)
 * are inlined via Glyph.
 */
const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#services' },
  { label: 'Attorneys', href: '#attorneys' },
  { label: 'Contact', href: '#contact' },
] as const

const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]
const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }]
const clockPaths = ['M12 6v6l4 2']
const clockCircles = [{ cx: '12', cy: '12', r: '10' }]
const shieldPaths = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
]
const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16']
const closePaths = ['M18 6 6 18', 'm6 6 12 12']
const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]
const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
]
const sunCircles = [{ cx: '12', cy: '12', r: '4' }]

const topBarDetails = [
  { value: '(555) 234-5678', paths: phonePaths, rects: [], circles: [] },
  { value: 'hello@verdictlaw.com', paths: mailPaths, rects: mailRects, circles: [] },
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  // The reference reads localStorage in the initializer; guard it so the
  // server render ships the light state (the browser-side initializer then
  // restores a persisted choice exactly like the reference).
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('verdict-dark') === '1',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('verdict-dark', dark ? '1' : '0')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-50">
      {/* Top contact bar */}
      <div className="bg-primary-950 text-gray-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 py-2 text-xs lg:px-8">
          <div className="flex items-center gap-6">
            {topBarDetails.map((detail) => (
              <span key={detail.value} className="inline-flex items-center gap-2">
                <Glyph
                  paths={detail.paths}
                  circles={detail.circles}
                  rects={detail.rects}
                  className="h-3.5 w-3.5 text-accent-400"
                />
                {detail.value}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2">
            <Glyph
              paths={clockPaths}
              circles={clockCircles}
              className="h-3.5 w-3.5 text-accent-400"
            />
            Mon - Fri: 8:00 AM - 6:00 PM
          </span>
        </div>
      </div>

      <nav
        aria-label="Main"
        className="border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Verdict home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-900 text-accent-400">
              <Glyph paths={shieldPaths} className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-primary-900">
              Verdict
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-accent-600"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDark((value) => !value)}
              aria-label="Toggle dark mode"
              className="rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-primary-900"
            >
              {dark ? (
                <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
              ) : (
                <Glyph paths={moonPaths} className="h-5 w-5" />
              )}
            </button>

            <a
              href="#home"
              className="hidden rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-primary-950 shadow-lg shadow-accent-500/25 transition-colors hover:bg-accent-600 sm:inline-flex"
            >
              Free Consultation
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-primary-900 lg:hidden"
            >
              {open ? (
                <Glyph paths={closePaths} className="h-6 w-6" />
              ) : (
                <Glyph paths={menuPaths} className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cn(
            'border-t border-gray-100 bg-white px-4 py-4 lg:hidden',
            open ? 'block' : 'hidden',
          )}
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-gray-700 transition-colors hover:text-accent-600"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href="#home"
              onClick={() => setOpen(false)}
              className="rounded-full bg-accent-500 px-5 py-3 text-center text-sm font-semibold text-primary-950 transition-colors hover:bg-accent-600"
            >
              Free Consultation
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
