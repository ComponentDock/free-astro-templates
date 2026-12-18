import { useEffect, useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Navbar — sticky header island (inside the page's `header` band, below the
 * ticker strip): the CandlestickChart tile + "Ticker" wordmark → `#home`,
 * the five desktop links Courses / Mentors / Markets / Pricing / About in
 * `hidden lg:flex`, the theme-toggle button (Moon/Sun), the "Sign in" link
 * (`hidden sm:block`), the gradient "Start Trading" ButtonLink → `#pricing`,
 * and the hamburger + `#mobile-menu` drawer that closes on link/CTA click.
 * The toggle flips `.dark` on `<html>` and persists to `ticker-theme`; the
 * initializer is guarded so the build-time SSR ships the default DARK state
 * (the design is dark by default — `<html class="dark">`), while the
 * browser-side initializer restores a persisted light choice. lucide
 * geometries (CandlestickChart / Menu / X / Moon / Sun) are inlined as SVG.
 */
const links = [
  { label: 'Courses', href: '#courses' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'Markets', href: '#markets' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#faq' },
] as const

const candlePaths = ['M9 5v4', 'M9 15v2', 'M17 3v2', 'M17 13v3', 'M3 3v16a2 2 0 0 0 2 2h16']
const candleRects = [
  { x: '7', y: '9', width: '4', height: '6', rx: '1' },
  { x: '15', y: '5', width: '4', height: '8', rx: '1' },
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

export function Navbar() {
  const [open, setOpen] = useState(false)
  // The reference reads localStorage in its useState initializer (defaulting
  // to dark); guard it so the server render ships the DEFAULT DARK state
  // (`<html class="dark">` — the page is dark by default) while the
  // browser-side initializer restores a persisted light choice.
  const [dark, setDark] = useState(
    () => typeof window === 'undefined' || window.localStorage.getItem('ticker-theme') !== 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('ticker-theme', dark ? 'dark' : 'light')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <nav
      aria-label="Main navigation"
      className="border-b border-gray-200 bg-white/80 backdrop-blur-lg transition-all dark:border-gray-800 dark:bg-gray-950/80"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <Glyph paths={candlePaths} rects={candleRects} className="h-4 w-4" />
          </span>
          Ticker
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>

          <a
            href="#pricing"
            className="hidden text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 sm:block dark:text-gray-300 dark:hover:text-white"
          >
            Sign in
          </a>

          <ButtonLink
            href="#pricing"
            className="bg-gradient-to-br from-primary-500 to-primary-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Start Trading
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle mobile menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 lg:hidden dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {open ? (
              <Glyph paths={closePaths} className="h-6 w-6" />
            ) : (
              <Glyph paths={menuPaths} className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          'border-t border-gray-200 bg-white px-4 pb-4 lg:hidden dark:border-gray-800 dark:bg-gray-950',
          open ? 'block' : 'hidden',
        )}
      >
        <div className="flex flex-col gap-1 pt-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-3">
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="block text-center text-sm font-medium text-gray-600 dark:text-gray-300"
          >
            Sign in
          </a>
          <ButtonLink
            href="#pricing"
            onClick={() => setOpen(false)}
            className="bg-gradient-to-br from-primary-500 to-primary-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Start Trading
          </ButtonLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
