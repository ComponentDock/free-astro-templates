import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Navbar — fixed header island: the Cross tile + "Sanctuary" wordmark →
 * `#home` with the "Love God. Love People." tagline, the six desktop
 * links in `hidden lg:flex`, the "Give" outline pill + "Plan Your Visit"
 * white pill → `#contact` (desktop-only), the scroll-driven
 * `data-variant` transparent → solid flip, the Moon/Sun dark flip that
 * toggles `.dark` on `<html>` and persists to `sanctuary-dark`, and the
 * hamburger + always-present `#mobile-menu` drawer (the reference
 * renders it always, hidden until toggled). lucide geometries (Cross /
 * Menu / X / Moon / Sun) are inlined as SVG.
 */
const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Events', href: '#events' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Sermons', href: '#sermons' },
  { label: 'Contact', href: '#contact' },
] as const

const crossPaths = [
  'M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z',
]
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
const sunCircles = [{ cx: 12, cy: 12, r: 4 }]
const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16']
const closePaths = ['M18 6 6 18', 'm6 6 12 12']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // The reference reads localStorage in the initializer; guard it so the
  // server render ships the light state (the browser-side initializer then
  // restores a persisted choice exactly like the reference).
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('sanctuary-dark') === '1',
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('sanctuary-dark', dark ? '1' : '0')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header
      data-variant={scrolled ? 'solid' : 'transparent'}
      className={cn(
        'fixed left-0 right-0 top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-white/95 shadow-sm backdrop-blur-sm dark:bg-gray-950/95' : 'bg-transparent',
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8"
      >
        <a href="#home" className="flex items-center gap-3" aria-label="Sanctuary home">
          <span
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-full transition-colors',
              scrolled
                ? 'bg-primary-600 text-white'
                : 'border border-white/30 bg-white/10 text-white',
            )}
          >
            <Glyph paths={crossPaths} className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                'block text-xl font-bold tracking-tight',
                scrolled ? 'text-gray-900 dark:text-white' : 'text-white',
              )}
            >
              Sanctuary
            </span>
            <span
              className={cn(
                'block text-xs font-medium',
                scrolled ? 'text-gray-500 dark:text-gray-400' : 'text-primary-100',
              )}
            >
              Love God. Love People.
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors',
                scrolled
                  ? 'text-gray-700 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400'
                  : 'text-primary-100 hover:text-white',
              )}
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
            className={cn(
              'rounded-lg p-2 transition-colors',
              scrolled
                ? 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                : 'text-white hover:bg-white/10',
            )}
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>

          <a
            href="#contact"
            className={cn(
              'hidden rounded-full border px-5 py-2.5 text-sm font-medium transition-colors lg:inline-flex',
              scrolled
                ? 'border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800'
                : 'border-white/30 text-white hover:bg-white/10',
            )}
          >
            Give
          </a>

          <a
            href="#contact"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-100 lg:inline-flex"
          >
            Plan Your Visit
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle mobile menu"
            className={cn(
              'rounded-lg p-2 transition-colors lg:hidden',
              scrolled
                ? 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                : 'text-white hover:bg-white/10',
            )}
          >
            {open ? (
              <Glyph paths={closePaths} className="h-6 w-6" />
            ) : (
              <Glyph paths={menuPaths} className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'border-t border-primary-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <div className="flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-gray-900 transition-colors hover:text-primary-600 dark:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-3">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full bg-primary-600 px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Plan Your Visit
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full border-2 border-primary-600 px-5 py-3 text-center text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 dark:border-primary-400 dark:text-primary-400"
          >
            Give
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
