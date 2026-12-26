import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'
import {
  menuPaths,
  moonPaths,
  sparklesCircles,
  sparklesPaths,
  sunCircles,
  sunPaths,
  xPaths,
} from './glyphs'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Models', href: '#models' },
  { label: 'Services', href: '#services' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

const DARK_KEY = 'pose-dark'

export function Navbar() {
  const [open, setOpen] = useState(false)
  // The reference reads localStorage at mount; the guard keeps the Astro SSR
  // export on the light default (no `dark` class, no storage read in HTML).
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem(DARK_KEY) === '1',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem(DARK_KEY, dark ? '1' : '0')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-ink shadow-md">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Pose">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
            <Glyph paths={sparklesPaths} circles={sparklesCircles} className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-2xl font-extrabold tracking-tight text-white">
              Pose
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-brand">
              MODEL AGENCY
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                'text-sm font-semibold uppercase tracking-wide text-gray-300 transition-colors hover:text-brand',
                index === 0 && 'text-brand',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle dark mode"
            className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-brand"
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="pose-mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-brand lg:hidden"
          >
            {open ? (
              <Glyph paths={xPaths} className="h-6 w-6" />
            ) : (
              <Glyph paths={menuPaths} className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div
        id="pose-mobile-menu"
        className={cn(
          'border-t border-gray-800 bg-ink px-4 py-4 lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg py-3 text-base font-semibold uppercase tracking-wide text-gray-200 transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
