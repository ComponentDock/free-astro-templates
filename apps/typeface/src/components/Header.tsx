import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@free-astro-templates/ui'
import { menuCloseLabel, menuOpenLabel, navLabel, navSections, siteName } from '../data'

/* Header island — the centered brand block (reference `div.logo-wrap`: huge
   Josefin Sans wordmark, 90px desktop / 40px mobile) plus the uppercase nav
   (reference `nav.navbar`: plain links + two click dropdowns). The hamburger
   toggle lives in the logo block and the collapsible panel (bg #e6e6e6) in
   the nav, so both states — menuOpen + the open dropdown — live here. */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const toggleMenu = (label: string) => {
    setOpenMenu((current) => (current === label ? null : label))
  }

  const linkClasses =
    'block px-4 py-7 text-base font-medium uppercase tracking-[.05em] text-black/60 transition-colors hover:text-black'

  return (
    <>
      <div className="relative px-4 pt-6 pb-2 text-center md:pt-10">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? menuCloseLabel : menuOpenLabel}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-ink md:hidden"
        >
          {menuOpen ? (
            <X className="h-7 w-7" aria-hidden="true" />
          ) : (
            <Menu className="h-7 w-7" aria-hidden="true" />
          )}
        </button>
        <h1 className="font-heading text-[40px] leading-none font-bold text-ink md:text-[90px]">
          <a href="#" className="text-ink transition-colors hover:text-brand">
            {siteName}
          </a>
        </h1>
      </div>
      <nav
        id="site-nav"
        aria-label={navLabel}
        className="border-b border-line bg-white md:bg-transparent"
      >
        <div className="mx-auto max-w-[1250px] px-4">
          <ul className="hidden items-center justify-center md:flex">
            {navSections.map((item) =>
              item.children ? (
                <li key={item.label} className="group relative">
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="true"
                    onClick={() => toggleMenu(item.label)}
                    className={cn(linkClasses, 'flex items-center gap-1.5')}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <ul
                    className={cn(
                      'absolute top-full left-0 z-20 hidden w-48 bg-white shadow-[0_2px_30px_rgba(0,0,0,.2)] group-hover:block',
                      openMenu === item.label && 'block',
                    )}
                  >
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-body transition-colors hover:bg-brand hover:text-white"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-current={item.label === 'Home' ? 'page' : undefined}
                    className={linkClasses}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
          {menuOpen && (
            <ul className="flex flex-col bg-line md:hidden">
              {navSections.map((item) => (
                <li key={item.label} className="border-b border-white/70 last:border-b-0">
                  <a
                    href={item.href}
                    className="block px-4 py-3 text-sm font-medium uppercase tracking-[.05em] text-black/70 hover:text-black"
                  >
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="pb-2">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            className="block px-8 py-1.5 text-sm text-body hover:text-black"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </>
  )
}
