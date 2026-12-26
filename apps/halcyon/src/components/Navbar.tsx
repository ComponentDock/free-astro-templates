import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'
import { menuPaths, xPaths } from './glyphs'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#features' },
  { label: 'Blog', href: '#testimonials' },
  { label: 'Contact', href: '#footer' },
] as const

/**
 * Navbar island (`client:load`): the fixed header over the hero, the
 * dark-mode toggle (the reference persists NOTHING — no localStorage, no
 * head script; the class flips on `<html>` for the session and unmount
 * restores the light default) and the `lg:hidden` hamburger drawer with the
 * same six links (closed in the static export).
 */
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate/95 backdrop-blur dark:bg-gray-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#home" className="font-serif text-2xl font-bold tracking-tight text-white">
          Halcyon<span className="text-brand">.</span>
        </a>

        <div className="flex items-center gap-3">
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.label === 'Home' ? 'page' : undefined}
                className={cn(
                  'text-sm font-semibold transition-colors hover:text-brand',
                  link.label === 'Home' ? 'text-brand' : 'text-white/80',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {dark ? 'Light mode' : 'Dark mode'}
          </button>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="rounded-full p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <Glyph paths={menuPaths} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate dark:bg-gray-950 lg:hidden">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <span className="font-serif text-2xl font-bold tracking-tight text-white">
              Halcyon<span className="text-brand">.</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/10"
            >
              <Glyph paths={xPaths} className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile menu" className="flex flex-col gap-2 px-6 py-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-4 py-3 text-base font-semibold transition-colors hover:bg-white/10',
                  link.label === 'Home' ? 'text-brand' : 'text-white/80',
                )}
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
