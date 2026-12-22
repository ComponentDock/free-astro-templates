import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { menuPaths, xPaths } from './glyphs'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * Navbar — island: the dark-mode toggle and the mobile drawer are the only
 * behaviour in the header (the reference persists NO preference — the toggle
 * only flips the `.dark` class on <html>), so the whole header ships as one
 * client:load island: black top bar (phone / hours / "Find us on map" →
 * #contact) over the white main bar (Motorly. wordmark → #home, six desktop
 * links, the "Dark mode"/"Light mode" toggle, the lg:hidden hamburger
 * opening the fixed full-screen #mobile-menu drawer — closing on link click
 * or the X button; the reference wires no Escape handler).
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
    <header className="sticky top-0 z-50">
      {/* Top bar — phone, hours, find-us-on-map (from the original dark strip). */}
      <div className="bg-coal text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6">
          <p className="hidden items-center gap-4 sm:flex">
            <span>(+123) 4567-7890-123</span>
            <span className="text-white/70">Mon-Sat: 10:00 - 16:00 / Sunday Close</span>
          </p>
          <a
            href="#contact"
            className="font-semibold uppercase tracking-wide text-brand hover:text-white"
          >
            Find us on map
          </a>
        </div>
      </div>

      {/* Main nav — white bar with logo, links, dark toggle, mobile menu. */}
      <div className="border-b border-black/5 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-gray-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="#home"
            className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink dark:text-white"
          >
            Motorly<span className="text-brand">.</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-sm font-semibold uppercase tracking-wide text-ink/70 transition-colors hover:text-brand dark:text-white/70 dark:hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="rounded-full border border-brand px-4 py-2 text-sm font-semibold uppercase text-brand transition-colors hover:bg-brand hover:text-white"
            >
              {dark ? 'Light mode' : 'Dark mode'}
            </button>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="rounded-full p-2 text-ink hover:bg-black/5 dark:text-white dark:hover:bg-white/10 lg:hidden"
            >
              <Glyph paths={menuPaths} className="h-6 w-6" />
            </button>
          </div>
        </div>

        {open && (
          <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden dark:bg-gray-950">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
                Motorly<span className="text-brand">.</span>
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-ink hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
              >
                <Glyph paths={xPaths} className="h-6 w-6" />
              </button>
            </div>
            <nav
              id="mobile-menu"
              aria-label="Mobile menu"
              className="flex flex-col gap-2 px-6 py-4"
            >
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-lg px-4 py-3 text-base font-semibold uppercase tracking-wide',
                    'text-ink/80 hover:bg-black/5 dark:text-white/80 dark:hover:bg-white/10',
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
