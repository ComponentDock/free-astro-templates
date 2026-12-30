import { useEffect, useState } from 'react'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import {
  brandName,
  brandPaths,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  searchLabel,
  socialLinks,
  toggleDarkLabel,
} from '../data'

/**
 * Navbar — the sticky top bar (island, client:load): the serif "Ochre"
 * wordmark → `#top`, the centered `nav[aria-label="Main"]` link list
 * (Home carries `aria-current="page"`), the search icon button, the
 * Moon/Sun dark-mode toggle (the reference persists the choice in
 * localStorage under `ochre-theme` — applied AFTER mount so the exported
 * HTML always ships the light default and hydration stays deterministic)
 * and the `md:hidden` hamburger (`aria-expanded`, "Open menu" ⇄ "Close
 * menu") that mounts the `nav[aria-label="Mobile"]` list below `md` —
 * every link closes it.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  // Mount-only: apply a persisted preference (see the doc comment).
  useEffect(() => {
    if (window.localStorage.getItem('ochre-theme') === 'dark') {
      setDark(true)
    }
  }, [])

  // Mirror the current mode onto <html> and persist it (the reference
  // writes on every change); unmount restores the light class.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('ochre-theme', dark ? 'dark' : 'light')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a
          href="#top"
          aria-label={brandName}
          className="font-display text-2xl font-bold text-ink transition-colors hover:text-brand dark:text-white dark:hover:text-brand"
        >
          {brandName}
        </a>

        <nav aria-label="Main" className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#top"
              aria-current={link === 'Home' ? 'page' : undefined}
              className="inline-flex h-16 items-center px-5 font-display text-sm font-medium text-ink transition-colors hover:bg-soft hover:text-brand dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-brand"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={searchLabel}
            className="rounded-full p-2 text-body transition-colors hover:bg-soft hover:text-brand dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-brand"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={toggleDarkLabel}
            className="rounded-full p-2 text-body transition-colors hover:bg-soft hover:text-brand dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-brand"
          >
            {dark ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <ul className="hidden items-center gap-3 border-l border-line pl-3 lg:flex">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href="#top"
                  aria-label={social.label}
                  className="text-body transition-colors hover:text-brand dark:text-gray-400 dark:hover:text-brand"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={brandPaths[social.name]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? menuCloseLabel : menuOpenLabel}
            className="rounded p-2 text-body transition-colors hover:bg-soft hover:text-brand dark:text-gray-400 dark:hover:bg-gray-800 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-line bg-white px-4 pb-4 pt-2 dark:border-gray-800 dark:bg-gray-900 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="block rounded px-3 py-2 font-display text-sm font-medium text-ink transition-colors hover:bg-soft hover:text-brand dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {link}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}

export default Navbar
