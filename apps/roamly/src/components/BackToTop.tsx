import { useEffect, useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { arrowUpPaths } from './glyphs'

/**
 * BackToTop — floating scroll-to-top button; hidden (pointer-events-none,
 * translate-y-4, opacity-0) until the page scrolls past 300px, exactly like
 * the reference. The ArrowUp geometry ships from glyphs.ts, not lucide.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        'fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg transition-all hover:bg-primary-700',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <Glyph paths={arrowUpPaths} className="h-5 w-5" />
    </button>
  )
}

export default BackToTop
