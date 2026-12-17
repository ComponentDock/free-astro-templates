import { useEffect, useState } from 'react'

/**
 * Navbar — sticky header island: gradient logo tile + "Schola" wordmark,
 * the desktop section links, Sign in / Get Started actions, the Moon/Sun
 * dark flip (toggles `.dark` on `<html>`) and the hamburger menu.
 * lucide geometries (Menu / X / Moon / Sun) are inlined as SVG paths.
 */

const links = [
  { label: 'Courses', href: '#courses' },
  { label: 'Categories', href: '#categories' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
] as const

const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
] as const

const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
] as const

const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

const closePaths = ['M18 6 6 18', 'm6 6 12 12'] as const

interface GlyphProps {
  paths: readonly string[]
  className?: string
}

function Glyph({ paths, className = 'h-5 w-5' }: GlyphProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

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
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="relative block h-10 w-10">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg" />
            <span className="absolute inset-1 rounded-md bg-white dark:bg-gray-950" />
            <span className="absolute inset-2 rounded bg-gradient-to-br from-primary-500 to-accent-500" />
          </span>
          <span className="font-display text-xl font-bold text-gray-900 dark:text-white">
            Schola
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#login"
            className="hidden rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white lg:block"
          >
            Sign in
          </a>
          <a
            href="#signup"
            className="hidden rounded-lg bg-gradient-to-r from-primary-600 to-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 lg:block"
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {dark ? <Glyph paths={sunPaths} /> : <Glyph paths={moonPaths} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white lg:hidden"
          >
            {open ? <Glyph paths={closePaths} /> : <Glyph paths={menuPaths} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-gray-100 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#login"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-gray-200 px-4 py-3 text-center text-base font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Sign in
            </a>
            <a
              href="#signup"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-gradient-to-r from-primary-600 to-primary-500 px-4 py-3 text-center text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Get Started
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
