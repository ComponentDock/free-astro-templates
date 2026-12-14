import { useEffect, useState } from 'react'
import { Button } from '@free-astro-templates/ui'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

/**
 * Navbar — one of the page's three React islands: the brand bar with the
 * section links (hidden below `sm`, like the reference) and the
 * dark-mode flip (`.dark` on <html>). The toggle is the shared ghost/sm
 * Button, exactly as the reference wires it. Every band around it is
 * static `.astro` markup.
 */
export default function Navbar() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="border-b border-line bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#home" className="text-xl font-bold tracking-tight text-ink dark:text-white">
          Boost<span className="text-brand">.</span>
        </a>

        <div className="flex items-center gap-4">
          <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-mist transition-colors hover:text-brand dark:text-gray-300 dark:hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button variant="ghost" size="sm" onClick={() => setDark((d) => !d)}>
            {dark ? 'Light mode' : 'Dark mode'}
          </Button>
        </div>
      </div>
    </header>
  )
}
