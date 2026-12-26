import { useState } from 'react'
import Glyph from './Glyph'
import { brand, cartCount, navItems } from '../data'
import {
  chevronDownPaths,
  heartPaths,
  menuPaths,
  searchCircles,
  searchPaths,
  shoppingBagPaths,
  xPaths,
} from './glyphs'

/** Navbar — the white storefront bar (island, `client:load`): the boxed
 *  "Drapely" wordmark, the centered uppercase desktop menu (Home carries a
 *  caret), the search / wishlist / bag icon cluster with the pink cart
 *  badge, an expanding search field and the `lg:hidden` hamburger whose
 *  drawer toggles block/hidden with the same five links (a link click
 *  closes it). */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-6 px-4 py-3 md:px-8">
        <a
          href="#home"
          className="border-2 border-ink px-[10px] py-2 text-xl leading-none tracking-[0.2em] text-black uppercase"
        >
          {brand.name}
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item, index) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 text-[15px] tracking-[0.05em] text-ink uppercase transition-colors hover:text-brand"
                >
                  {item.label}
                  {index === 0 && <Glyph paths={chevronDownPaths} className="h-3 w-3" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Open search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
            className="text-ink transition-colors hover:text-brand"
          >
            <Glyph paths={searchPaths} circles={searchCircles} className="h-5 w-5" />
          </button>

          <a
            href="#popular"
            aria-label="Wishlist"
            className="hidden text-ink transition-colors hover:text-brand sm:block"
          >
            <Glyph paths={heartPaths} className="h-5 w-5" />
          </a>

          <a
            href="#popular"
            aria-label="Shopping bag"
            className="relative text-ink transition-colors hover:text-brand"
          >
            <Glyph paths={shoppingBagPaths} className="h-5 w-5" />
            <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] leading-4 font-normal text-white">
              {cartCount}
            </span>
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="drapely-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="text-ink transition-colors hover:text-brand lg:hidden"
          >
            {menuOpen ? (
              <Glyph paths={xPaths} className="h-5 w-5" />
            ) : (
              <Glyph paths={menuPaths} className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-line bg-white">
          <div className="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-4 py-3 md:px-8">
            <Glyph paths={searchPaths} circles={searchCircles} className="h-4 w-4 text-body" />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products"
              className="h-10 w-full border border-line px-3 text-sm text-ink focus:border-brand focus:outline-none"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
              className="text-ink transition-colors hover:text-brand"
            >
              <Glyph paths={xPaths} className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {menuOpen && (
        <nav
          id="drapely-mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-white lg:hidden"
        >
          <ul className="mx-auto w-full max-w-[1200px] px-4 py-2 md:px-8">
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-line last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:text-brand"
                >
                  {item.label}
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
