import { useEffect, useState } from 'react'
import { Glyph } from './Glyph'

const arrowUpPaths = ['m5 12 7-7 7 7', 'M12 19V5']

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed right-6 bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-soft-lg transition-colors hover:bg-primary-700"
    >
      <Glyph paths={arrowUpPaths} className="h-5 w-5" />
    </button>
  )
}

export default BackToTop
