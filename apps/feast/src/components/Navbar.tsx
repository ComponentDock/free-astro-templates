import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Button } from '@free-astro-templates/ui'
import {
  blogDropdown,
  brandName,
  closeMenuLabel,
  contactLink,
  ctaLabel,
  desktopNavLabel,
  homeLinkLabel,
  mobileNavLabel,
  navLinks,
  openMenuLabel,
  pagesDropdown,
} from '../data'

/**
 * Navbar island — the dropdowns and the mobile menu toggle are behaviour,
 * so the whole sticky header (wordmark + desktop nav + Blog/Pages
 * dropdowns + Custom Order CTA + mobile menu) ships as one `client:load`
 * island. Dropdown lists and the mobile block ship collapsed (absent from
 * the SSR markup), exactly as the reference renders them.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [blogOpen, setBlogOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2" aria-label={homeLinkLabel}>
            <span className="font-sans text-2xl font-bold text-navy">{brandName}</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label={desktopNavLabel}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-gray-700 transition-colors hover:text-primary-500"
              >
                {link.label}
              </a>
            ))}

            {/* Blog Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setBlogOpen(!blogOpen)
                  setPagesOpen(false)
                }}
                aria-expanded={blogOpen}
                className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wide text-gray-700 transition-colors hover:text-primary-500"
              >
                Blog <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </button>
              {blogOpen && (
                <ul className="absolute left-0 top-full z-10 mt-2 w-40 rounded-lg border bg-white py-2 shadow-lg">
                  {blogDropdown.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setBlogOpen(false)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pages Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setPagesOpen(!pagesOpen)
                  setBlogOpen(false)
                }}
                aria-expanded={pagesOpen}
                className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wide text-gray-700 transition-colors hover:text-primary-500"
              >
                Pages <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </button>
              {pagesOpen && (
                <ul className="absolute left-0 top-full z-10 mt-2 w-40 rounded-lg border bg-white py-2 shadow-lg">
                  {pagesDropdown.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setPagesOpen(false)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <a
              href={contactLink.href}
              className="text-sm font-semibold uppercase tracking-wide text-gray-700 transition-colors hover:text-primary-500"
            >
              {contactLink.label}
            </a>
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Button
              variant="outline"
              className="border-navy text-navy hover:bg-navy hover:text-white"
            >
              {ctaLabel}
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? closeMenuLabel : openMenuLabel}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="border-t pb-4 lg:hidden" aria-label={mobileNavLabel}>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block px-2 py-2 text-sm font-semibold text-gray-700"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={contactLink.href}
                  className="block px-2 py-2 text-sm font-semibold text-gray-700"
                  onClick={() => setMobileOpen(false)}
                >
                  {contactLink.label}
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <Button variant="outline" className="w-full border-navy text-navy">
                {ctaLabel}
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
