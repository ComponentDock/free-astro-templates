import { useEffect, useState } from 'react'
import { Glyph } from './Glyph'
import { radioCircles, radioPaths } from './glyphs'

/* Full-screen loading overlay: hides once the window `load` event fires.
   A document that is already complete never fires another `load`, so
   readiness is derived during render instead of written from the effect.
   The reference reads `document` unguarded during render; the port guards
   the server render (no `document` in prerender) so the overlay ships in
   the SSR HTML and hydration in the browser behaves exactly like the SPA. */
export function Preloader() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const hide = () => setLoaded(true)
    window.addEventListener('load', hide)
    return () => window.removeEventListener('load', hide)
  }, [])

  const hidden = loaded || (typeof document !== 'undefined' && document.readyState === 'complete')

  if (hidden) {
    return null
  }

  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-950"
    >
      <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-full bg-primary-600 text-white">
        <Glyph paths={radioPaths} circles={radioCircles} className="h-7 w-7" />
      </span>
    </div>
  )
}

export default Preloader
