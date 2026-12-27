import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { navLinks } from '../data'

/**
 * Navbar island (`client:load`) — the sticky header: the 4-line hamburger
 * toggle (`aria-expanded`, panel closes on any link click) and the
 * class-based dark-mode flip (`.dark` on <html>, moon/sun glyph swap).
 * The wordmark branding band above it is static `Branding.astro`.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
  }

  const linkClass =
    'border-b-2 border-transparent px-5 py-1 text-xs uppercase tracking-[0.08rem] text-ink transition-colors hover:border-ink dark:text-gray-200 dark:hover:border-gray-100'

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6">
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((current) => !current)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 text-ink lg:hidden dark:text-gray-200"
        >
          {mobileOpen ? (
            /* lucide X */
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
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          ) : (
            <>
              <span className="block h-0.5 w-6 bg-current" aria-hidden="true"></span>
              <span className="block h-0.5 w-6 bg-current" aria-hidden="true"></span>
              <span className="block h-0.5 w-6 bg-current" aria-hidden="true"></span>
              <span className="block h-0.5 w-6 bg-current" aria-hidden="true"></span>
            </>
          )}
        </button>

        <nav aria-label="Primary" className="hidden items-center justify-center lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link}
              href={index === 0 ? '#home' : `#${link.toLowerCase().replaceAll(' ', '-')}`}
              aria-current={index === 0 ? 'page' : undefined}
              className={cn(linkClass, index === 0 && 'border-ink dark:border-gray-100')}
            >
              {link}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle dark mode"
          onClick={toggleDark}
          className="text-ink transition-colors hover:text-meta lg:ml-4 dark:text-gray-200 dark:hover:text-gray-400"
        >
          {dark ? (
            /* lucide Sun */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2"></path>
              <path d="M12 20v2"></path>
              <path d="m4.93 4.93 1.41 1.41"></path>
              <path d="m17.66 17.66 1.41 1.41"></path>
              <path d="M2 12h2"></path>
              <path d="M20 12h2"></path>
              <path d="m6.34 17.66-1.41 1.41"></path>
              <path d="m19.07 4.93-1.41 1.41"></path>
            </svg>
          ) : (
            /* lucide Moon */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-gray-100 bg-white lg:hidden dark:border-gray-800 dark:bg-gray-950"
        >
          <ul className="flex flex-col px-6 py-4">
            {navLinks.map((link, index) => (
              <li key={link}>
                <a
                  href={index === 0 ? '#home' : `#${link.toLowerCase().replaceAll(' ', '-')}`}
                  aria-current={index === 0 ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-gray-100 py-2 text-xs uppercase tracking-[0.08rem] text-ink dark:border-gray-800 dark:text-gray-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar
