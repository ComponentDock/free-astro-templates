import { useEffect, useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Team', href: '#team' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * NavControls — the React island of the navbar: the dark-mode flip
 * (`.dark` on <html>), the hamburger and the full-screen mobile menu
 * (wordmark + all six links + "Request a quote"). The wordmark, the
 * desktop link list and the desktop quote link around it are static
 * `.astro` markup (`Navbar.astro`).
 *
 * The original design is light, so the toggle starts in light mode (the
 * page ships `<html lang="en">` to match).
 */
export default function NavControls() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => setDark((d) => !d)}
        className="rounded border border-black/15 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand dark:border-white/25 dark:text-white dark:hover:border-brand dark:hover:text-brand"
      >
        {dark ? 'Light mode' : 'Dark mode'}
      </button>

      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="rounded p-2 text-ink hover:bg-black/5 lg:hidden dark:text-white dark:hover:bg-white/10"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* lucide Menu */}
          <path d="M4 5h16"></path>
          <path d="M4 12h16"></path>
          <path d="M4 19h16"></path>
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden dark:bg-gray-950">
          <div className="flex items-center justify-between px-4 py-5 sm:px-6">
            <span className="font-display text-2xl font-bold text-ink dark:text-white">
              Facet<span className="text-brand">.</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="rounded p-2 text-ink hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
                aria-hidden="true"
              >
                {/* lucide X */}
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
          <nav id="mobile-menu" aria-label="Mobile menu" className="flex flex-col gap-2 px-6 py-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-medium text-ink/80 hover:bg-black/5 dark:text-white/80 dark:hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-brand px-4 py-3 text-center text-base font-medium text-white"
            >
              Request a quote
            </a>
          </nav>
        </div>
      )}
    </div>
  )
}
