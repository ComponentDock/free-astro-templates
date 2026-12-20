import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

const links = [
  { label: 'About', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Specialists', href: '#specialists' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
] as const

/* lucide geometry, extracted from the reference's icon modules */
const sparklesPaths = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
]
const sparklesCircles = [{ cx: '4', cy: '20', r: '2' }]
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
const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16']
const xPaths = ['M18 6 6 18', 'm6 6 12 12']

export function Navbar() {
  const [open, setOpen] = useState(false)
  // The reference reads localStorage in the initializer; guard it so the
  // server render ships the light state (the browser-side initializer then
  // restores a persisted choice exactly like the reference).
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('sooth-theme') === 'dark',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('sooth-theme', dark ? 'dark' : 'light')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg transition-colors dark:border-gray-800 dark:bg-gray-950/80">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-20 lg:px-8"
      >
        <a href="#home" className="flex items-center gap-2" aria-label="Sooth home">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-white">
            <Glyph paths={sparklesPaths} circles={sparklesCircles} className="h-4 w-4" />
          </span>
          <span className="font-heading text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            Sooth
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle dark mode"
            className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {dark ? (
              <Glyph
                paths={sunPaths}
                circles={[{ cx: '12', cy: '12', r: '4' }]}
                className="h-5 w-5"
              />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>

          <a
            href="#contact"
            className={cn(
              'hidden rounded-full bg-primary-600 px-5 py-2.5 text-sm font-medium text-white',
              'transition-colors hover:bg-primary-700 sm:inline-flex',
            )}
          >
            Book Now
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle mobile menu"
            className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 lg:hidden"
          >
            {open ? (
              <Glyph paths={xPaths} className="h-5 w-5" />
            ) : (
              <Glyph paths={menuPaths} className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open ? (
        <div className="border-t border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
            >
              Book Now
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
