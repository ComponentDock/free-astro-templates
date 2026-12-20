import { useEffect, useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Navbar — fixed header island: the Workflow tile + "Dealflow" wordmark →
 * `#home`, the six desktop links (Features → `#features`, Pricing →
 * `#pricing`, Integrations → `#integrations`, About → `#about`, Blog →
 * `#blog`, Contact → `#contact` — the last four name nothing, exactly like
 * the reference), the Moon/Sun dark flip that toggles `.dark` on `<html>`
 * and persists to `dealflow-dark`, the "Start Free Trial" pill (lg+) →
 * `#contact`, and the hamburger + `#mobile-menu` drawer (link and CTA
 * clicks close it). The reference reads localStorage in the initializer; it
 * is guarded so the server render ships the light state. lucide geometries
 * (Workflow / Moon / Sun / Menu / X) are inlined via Glyph.
 */
const links = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

const workflowPaths = ['M7 11v4a2 2 0 0 0 2 2h4']
const workflowRects = [
  { x: '3', y: '3', width: '8', height: '8', rx: '2' },
  { x: '13', y: '13', width: '8', height: '8', rx: '2' },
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
const sunCircles = [{ cx: '12', cy: '12', r: '4' }]
const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16']
const closePaths = ['M18 6 6 18', 'm6 6 12 12']

export function Navbar() {
  const [open, setOpen] = useState(false)
  // The reference reads localStorage in the initializer; guard it so the
  // server render ships the light state (the browser-side initializer then
  // restores a persisted choice exactly like the reference).
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('dealflow-dark') === '1',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('dealflow-dark', dark ? '1' : '0')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-gray-950/85 backdrop-blur-sm">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8"
      >
        <a href="#home" className="flex items-center gap-2" aria-label="Dealflow home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Glyph paths={workflowPaths} rects={workflowRects} className="h-4 w-4" />
          </span>
          <span className="text-xl font-bold tracking-tight text-white">Dealflow</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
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
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>

          <ButtonLink
            href="#contact"
            className="hidden h-auto rounded-full px-5 py-2.5 text-sm font-semibold shadow-lg shadow-primary-600/30 lg:inline-flex"
          >
            Start Free Trial
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle mobile menu"
            className="rounded-lg p-2 text-gray-300 transition-colors hover:bg-gray-800 lg:hidden"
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
          'border-t border-gray-800 bg-gray-950 px-4 py-6 lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <div className="flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-gray-200 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 w-full justify-center rounded-full"
          >
            Start Free Trial
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}

export default Navbar
