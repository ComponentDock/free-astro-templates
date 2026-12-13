import { useEffect, useState } from 'react'
import { NAV_LINKS, SPY_IDS } from '../content'
import { useScrollSpy } from '../lib/useScrollSpy'
import Wordmark from './Wordmark'

/** Menu (three bars) and close (×) geometries — lucide, drawn inline. */
function MenuIcon() {
  return (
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
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </svg>
  )
}

function XIcon() {
  return (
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

/**
 * Sticky translucent header: nine labels from `lg`, the solidify-on-scroll
 * shadow past 50 px, a `.nav-active` scroll-spy over the four bands whose nav
 * labels name them, and a disclosure panel below `lg` (rendered only while
 * open, so its links are truly absent from the accessibility tree when
 * closed). The whole header is an island because disclosure + shadow + scroll
 * spy are all genuine behaviour.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(SPY_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      data-testid="site-header"
      className={`sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg transition-shadow${
        scrolled ? ' shadow-lg' : ''
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:h-20 lg:px-8">
        <a href="#top" aria-label="Veranda home" className="flex items-center">
          <Wordmark />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.target}
              aria-current={active === link.spy ? 'page' : undefined}
              className={`text-sm font-medium transition-colors hover:text-gray-900${
                active === link.spy ? ' nav-active' : ' text-gray-600'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#pricing" className="btn btn-primary hidden sm:inline-flex">
            Join the Community
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-gray-200 bg-white lg:hidden">
          <nav className="px-4 py-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.target}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-gray-900"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 border-t border-gray-200 pt-4">
              <a href="#pricing" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Join the Community
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
