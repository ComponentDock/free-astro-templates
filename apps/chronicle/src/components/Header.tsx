import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { ChevronDown, Lock, Menu, Search, X } from 'lucide-react'
import { cn } from '@free-astro-templates/ui'
import { navItems, searchPlaceholder, siteName, subMenuLinks } from '../data'

/**
 * Header island (`client:load`, the whole `<header>` of the page) —
 * the only part of the top chrome that behaves: the search toggle
 * expands the inline form, the burger opens the fixed aside menu and
 * the X closes it. The state is shared between the top row and the
 * aside (as in the reference's App), so both live in this one island;
 * the Categories dropdowns are CSS (`group-hover`) exactly as the
 * reference wires them. Every band around this island is static
 * `.astro`.
 */
export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // The reference's handler only prevents the navigation; the search
  // input is a plain uncontrolled field, so no validation state ships.
  const handleSearch = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <header className="relative z-40">
      <div className="relative border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
          <a
            href="#home"
            className="hidden items-center gap-1 text-sm text-ink transition-colors hover:text-brand lg:inline-flex"
          >
            <Lock className="mr-1 h-4 w-4" aria-hidden="true" />
            Sign In
          </a>

          <a
            href="#home"
            className="font-display text-[2rem] leading-none text-ink transition-colors hover:text-brand"
          >
            {siteName}
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen((open) => !open)}
              className="flex h-10 items-center gap-1 text-sm text-ink transition-colors hover:text-brand"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-brand lg:hidden"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <form
            role="search"
            aria-label="Site search"
            onSubmit={handleSearch}
            className="absolute top-full right-4 z-40 sm:right-6"
          >
            <label htmlFor="top-search" className="sr-only">
              Search
            </label>
            <input
              id="top-search"
              type="search"
              placeholder={searchPlaceholder}
              autoFocus
              className="h-[45px] w-[260px] border-2 border-tile bg-white px-3 text-base text-ink placeholder:text-meta/70 focus:border-line focus:outline-none sm:w-[320px]"
            />
          </form>
        )}
      </div>

      <nav aria-label="Main" className="hidden border-b border-black/10 bg-white lg:block">
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6">
          {navItems.map((item) => (
            <li key={item.label} className="group relative">
              <a
                href="#home"
                className={cn(
                  'inline-flex items-center gap-1 px-4 py-3 text-base text-ink transition-colors hover:text-brand',
                  item.active && 'text-brand',
                )}
              >
                {item.label}
                {item.dropdown && <ChevronDown className="h-4 w-4" aria-hidden="true" />}
              </a>
              {item.dropdown && (
                <div className="invisible absolute top-full left-0 z-30 w-48 bg-white opacity-0 shadow-[0_15px_30px_0_rgba(0,0,0,0.05)] transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.dropdown.map((label) => (
                    <div key={label} className="group/sub relative">
                      <a
                        href="#home"
                        className="block px-4 py-2.5 text-sm text-ink transition-colors hover:bg-tile hover:text-brand"
                      >
                        {label}
                      </a>
                      {label === 'Menu Two' && item.label === 'Categories' && (
                        <div className="invisible absolute top-0 left-full w-48 bg-white opacity-0 shadow-[0_15px_30px_0_rgba(0,0,0,0.05)] transition-all duration-150 group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100">
                          {subMenuLinks.map((sub) => (
                            <a
                              key={sub}
                              href="#home"
                              className="block px-4 py-2.5 text-sm text-ink transition-colors hover:bg-tile hover:text-brand"
                            >
                              {sub}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {menuOpen && (
        <aside
          aria-label="Menu"
          className="fixed top-0 right-0 z-50 flex h-full w-[360px] max-w-full flex-col overflow-y-auto bg-white p-8 shadow-xl lg:hidden"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="mb-8 flex h-10 w-10 items-center justify-center self-end text-ink transition-colors hover:text-brand"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href="#home"
                  className={cn(
                    'block py-2 text-base text-ink transition-colors hover:text-brand',
                    item.active && 'text-brand',
                  )}
                >
                  {item.label}
                </a>
                {item.dropdown && (
                  <>
                    {item.dropdown.map((label) => (
                      <a
                        key={label}
                        href="#home"
                        className="block py-1.5 pl-4 text-sm text-meta/70 transition-colors hover:text-brand"
                      >
                        {label}
                      </a>
                    ))}
                    {subMenuLinks.map((label) => (
                      <a
                        key={label}
                        href="#home"
                        className="block py-1.5 pl-4 text-sm text-meta/70 transition-colors hover:text-brand"
                      >
                        {label}
                      </a>
                    ))}
                  </>
                )}
              </li>
            ))}
          </ul>
          <form
            role="search"
            aria-label="Mobile search"
            onSubmit={handleSearch}
            className="mt-8 border-t border-black/10 pt-8"
          >
            <label htmlFor="mobile-search" className="sr-only">
              Search
            </label>
            <div className="flex items-center gap-2 border-2 border-tile px-3">
              <Search className="h-4 w-4 text-meta/70" aria-hidden="true" />
              <input
                id="mobile-search"
                type="search"
                placeholder={searchPlaceholder}
                className="h-[45px] w-full bg-transparent text-base text-ink placeholder:text-meta/70 focus:outline-none"
              />
            </div>
          </form>
        </aside>
      )}
    </header>
  )
}

export default Header
