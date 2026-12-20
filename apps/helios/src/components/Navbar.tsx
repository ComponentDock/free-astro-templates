import { useEffect, useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

const serviceLinks = [
  { label: 'Residential Solar', href: '#services' },
  { label: 'Commercial Solar', href: '#services' },
  { label: 'Battery Storage', href: '#services' },
] as const

const DARK_KEY = 'helios-dark'

/* lucide geometry, extracted from the reference's icon modules */
const sunMediumPaths = [
  'M12 3v1',
  'M12 20v1',
  'M3 12h1',
  'M20 12h1',
  'm18.364 5.636-.707.707',
  'm6.343 17.657-.707.707',
  'm5.636 5.636.707.707',
  'm17.657 17.657.707.707',
]
const sunMediumCircles = [{ cx: '12', cy: '12', r: '4' }]
const chevronDownPaths = ['m6 9 6 6 6-6']
const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]
const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
]
const sunCircles = [{ cx: '12', cy: '12', r: '4' }]
const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16']
const xPaths = ['M18 6 6 18', 'm6 6 12 12']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  // The reference reads localStorage in the initializer; guard it so the
  // server render ships the light state (the browser-side initializer then
  // restores a persisted choice exactly like the reference).
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem(DARK_KEY) === '1',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem(DARK_KEY, dark ? '1' : '0')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  useEffect(() => {
    if (!open) {
      return
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/95">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8"
      >
        <a href="#home" className="flex items-center gap-2" aria-label="Helios home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
            <Glyph paths={sunMediumPaths} circles={sunMediumCircles} className="h-5 w-5" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Helios
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) =>
            link.label === 'Services' ? (
              <div key={link.label} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((value) => !value)}
                  aria-expanded={servicesOpen}
                  aria-controls="services-dropdown"
                  className="flex items-center gap-1 text-sm font-semibold text-gray-700 transition-colors hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"
                >
                  Services
                  <Glyph
                    paths={chevronDownPaths}
                    className={cn('h-4 w-4 transition-transform', servicesOpen && 'rotate-180')}
                  />
                </button>
                {servicesOpen && (
                  <div
                    id="services-dropdown"
                    className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-gray-900"
                  >
                    {serviceLinks.map((service) => (
                      <a
                        key={service.label}
                        href={service.href}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-primary-600 dark:text-gray-300 dark:hover:bg-gray-800"
                      >
                        {service.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-gray-700 transition-colors hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"
              >
                {link.label}
              </a>
            ),
          )}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle dark mode"
            className="rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {dark ? (
              <Glyph paths={sunPaths} circles={sunCircles} className="h-5 w-5" />
            ) : (
              <Glyph paths={moonPaths} className="h-5 w-5" />
            )}
          </button>
          <ButtonLink
            href="#contact"
            className="hidden px-5 py-2.5 text-sm font-semibold sm:inline-flex"
          >
            Get Free Quote
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle mobile menu"
            className="rounded-full p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 lg:hidden"
          >
            {open ? (
              <Glyph paths={xPaths} className="h-6 w-6" />
            ) : (
              <Glyph paths={menuPaths} className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'border-t border-gray-100 bg-white px-4 py-6 dark:border-gray-800 dark:bg-gray-950 lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <div className="flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base font-semibold text-gray-900 transition-colors hover:text-primary-600 dark:text-white"
            >
              {link.label}
            </a>
          ))}
          {serviceLinks.map((service) => (
            <a
              key={service.label}
              href={service.href}
              onClick={() => setOpen(false)}
              className="pl-4 text-sm font-medium text-gray-600 transition-colors hover:text-primary-600 dark:text-gray-400"
            >
              {service.label}
            </a>
          ))}
          <ButtonLink href="#contact" onClick={() => setOpen(false)} className="mt-2">
            Get Free Quote
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}

export default Navbar
