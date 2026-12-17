import { useEffect, useState } from 'react'
import { ButtonLink } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Navbar — sticky header island: the amber scissors tile + "Fade"
 * wordmark, the six desktop section links (`hidden lg:flex` — the
 * reference ships no mobile menu), the Book Now CTA and the Moon/Sun
 * dark flip that toggles `.dark` on `<html>`. lucide geometries
 * (Scissors / Moon / Sun) are inlined as SVG.
 */
const links = [
  { label: 'About', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Barbers', href: '#team' },
  { label: 'Pricing', href: '#faq' },
  { label: 'Blog', href: '#contact' },
  { label: 'Contact', href: '#contact' },
] as const

const scissorsCircles = [
  { cx: 6, cy: 6, r: 3 },
  { cx: 6, cy: 18, r: 3 },
]
const scissorsPaths = ['M8.12 8.12 12 12', 'M20 4 8.12 15.88', 'M14.8 14.8 20 20']
const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]
const sunCircles = [{ cx: 12, cy: 12, r: 4 }]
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

export function Navbar() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg transition-all dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500 text-sm font-extrabold text-gray-900">
            <Glyph paths={scissorsPaths} circles={scissorsCircles} className="h-4 w-4" />
          </span>
          Fade
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-accent-600 dark:text-gray-300 dark:hover:text-accent-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href="#contact" size="sm" className="rounded-lg px-5">
            Book Now
          </ButtonLink>

          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
