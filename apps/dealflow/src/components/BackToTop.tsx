import { useEffect, useState } from 'react'
import { Glyph } from './Glyph'

const SCROLL_THRESHOLD = 400
const arrowUpPaths = ['m5 12 7-7 7 7', 'M12 19V5']

/**
 * BackToTop — scroll-driven island: renders nothing until `scrollY` passes
 * 400 (the reference's threshold), then a round primary button that
 * smooth-scrolls to the top. SSR therefore ships no button. lucide
 * ArrowUp geometry inlined via Glyph.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SCROLL_THRESHOLD)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) {
    return null
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/40 transition-colors hover:bg-primary-700"
    >
      <Glyph paths={arrowUpPaths} className="h-5 w-5" />
    </button>
  )
}

export default BackToTop
