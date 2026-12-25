import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { menuPaths, xPaths } from './glyphs'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Services', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Contact', href: '#appointment' },
] as const

/**
 * Navbar — the sticky white header (island, `client:load`): the "Medora"
 * wordmark → `#home`, the six caps desktop links (`hidden` below lg) with
 * the active underline on Home, and the hamburger whose full-screen drawer
 * renders only while open. No dark toggle ships — the reference declares a
 * class-based `dark` variant but ships no toggle and no `dark:` classes, so
 * the exported HTML stays the light default with no storage reads.
 */
export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="text-2xl font-extrabold tracking-tight text-brand">
          Medora
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={index === 0 ? 'page' : undefined}
              className={cn(
                'border-b-2 py-1 text-xs font-semibold uppercase tracking-widest transition-colors',
                index === 0
                  ? 'border-brand text-brand'
                  : 'border-transparent text-ink/70 hover:border-brand hover:text-brand',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="rounded p-2 text-ink hover:bg-paper lg:hidden"
        >
          <Glyph paths={menuPaths} className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <span className="text-2xl font-extrabold tracking-tight text-brand">Medora</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="rounded p-2 text-ink hover:bg-paper"
            >
              <Glyph paths={xPaths} className="h-6 w-6" />
            </button>
          </div>
          <nav id="mobile-menu" aria-label="Mobile menu" className="flex flex-col gap-1 px-6 py-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-widest text-ink/80 hover:bg-paper"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
