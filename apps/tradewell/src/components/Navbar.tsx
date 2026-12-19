import { useEffect, useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Navbar — sticky header island: the CandlestickChart tile + "Tradewell"
 * wordmark → `#home`, the five desktop links (Invest → `#invest`, Markets →
 * `#markets`, Pricing → `#pricing`, Learn → `#faq`, About → dead `#`), the
 * "Markets Open" live pill, the "Log in" link, the gradient "Get Started"
 * CTA, the Moon/Sun dark flip that toggles `.dark` on `<html>` and persists
 * to `tradewell-theme`, and the hamburger + `#mobile-menu` drawer (link and
 * CTA clicks close it). lucide geometries (CandlestickChart / Menu / X /
 * Moon / Sun) are inlined as SVG.
 */
const links = [
  { label: 'Invest', href: '#invest' },
  { label: 'Markets', href: '#markets' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Learn', href: '#faq' },
  { label: 'About', href: '#' },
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
  // The reference reads localStorage in the initializer; guard it so the
  // server render ships the light state (the browser-side initializer then
  // restores a persisted choice exactly like the reference).
  const [dark, setDark] = useState(
    () =>
      typeof window !== 'undefined' && window.localStorage.getItem('tradewell-theme') === 'dark',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('tradewell-theme', dark ? 'dark' : 'light')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <nav
      aria-label="Main navigation"
      className="border-b border-gray-200 bg-white/80 backdrop-blur-lg transition-all dark:border-gray-800 dark:bg-gray-950/80"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <Glyph paths={candlePaths} rects={candleRects} className="h-5 w-5" />
          </span>
          Tradewell
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-primary-600 dark:text-gray-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full bg-accent-100 px-3 py-1.5 text-xs font-semibold text-accent-700 xl:inline-flex dark:bg-accent-900/50 dark:text-accent-300">
            <span
              className="h-2 w-2 animate-pulse-live rounded-full bg-accent-500"
              aria-hidden="true"
            />
            Markets Open
          </span>

          <a
            href="#login"
            className="hidden text-sm font-medium text-gray-700 transition-colors hover:text-primary-600 sm:block dark:text-gray-300 dark:hover:text-white"
          >
            Log in
          </a>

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

          <ButtonLink
            href="#pricing"
            className="hidden rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 px-5 py-2.5 text-sm font-semibold shadow-[0_4px_20px_-4px] shadow-primary-500/40 hover:from-primary-400 hover:to-primary-500 sm:inline-flex"
          >
            Get Started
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
              className="block rounded-lg px-3 py-3 text-base font-medium text-gray-900 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-3">
          <ButtonLink
            href="#pricing"
            onClick={() => setOpen(false)}
            className="w-full rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 py-3 font-semibold"
          >
            Get Started
          </ButtonLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
