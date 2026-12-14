import { useEffect, useState } from 'react'
import { Button } from '@free-astro-templates/ui'

/**
 * Navbar — the page's only React island: the brand bar (the reference
 * navbar carries no section links — brand + toggle only) and the
 * dark-mode flip (`.dark` on <html>). Every band around it is static
 * `.astro` markup rendered with zero client JS.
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
          Zest<span className="text-brand">.</span>
        </a>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setDark((d) => !d)}>
            {dark ? 'Light mode' : 'Dark mode'}
          </Button>
        </div>
      </div>
    </header>
  )
}
