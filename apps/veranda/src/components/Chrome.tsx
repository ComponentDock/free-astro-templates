import { useEffect, useState } from 'react'

/** 2 px brand bar: scrolled pixels over the scrollable height. A document
 *  shorter than the viewport stays at zero instead of dividing by a negative
 *  maximum. */
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      data-testid="scroll-progress"
      className="fixed top-0 left-0 z-[60] h-0.5 bg-primary-600"
      style={{ width: `${progress}%` }}
    />
  )
}

/** White overlay with a brand ring, gone once the document is complete. The
 *  hidden state is derived from `readyState` on mount, so a cached visit (or
 *  jsdom, which reports `complete`) never traps the overlay. */
function Preloader() {
  const [loaded, setLoaded] = useState(true)

  useEffect(() => {
    if (document.readyState === 'complete') {
      return
    }
    setLoaded(false)
    const onLoad = () => setLoaded(true)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  if (loaded) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      data-testid="preloader"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-white"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600" />
    </div>
  )
}

/** 48 px brand disc, fixed bottom-right, shown once the page is past 300 px. */
function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700${
        visible ? ' opacity-100' : ' pointer-events-none opacity-0'
      }`}
    >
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
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </svg>
    </button>
  )
}

/**
 * Two-button bar for phones, mounted only while the cookie strip is closed.
 * The reference stacks both fixed bars at the same `bottom-0` and clips one;
 * here only one of the two is ever in the document, so the strip can never
 * cover the bar (and the bar never covers the strip).
 */
function MobileCta() {
  return (
    <div
      data-testid="mobile-cta"
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-gray-200 bg-white p-3 shadow-lg lg:hidden"
    >
      <a
        href="#discussions"
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-center text-sm font-medium text-gray-700"
      >
        Read the threads
      </a>
      <a
        href="#pricing"
        className="flex-1 rounded-lg bg-primary-600 px-4 py-2.5 text-center text-sm font-medium text-white"
      >
        Join the Community
      </a>
    </div>
  )
}

const COOKIE_DELAY_MS = 1500

/**
 * Consent strip: 1,500 ms after mount, once. The choice lives in component
 * state — no storage key is invented for a demo page — and while the strip is
 * up it owns the bottom of the screen, so the mobile action bar is unmounted.
 */
function CookieStrip({ open, onDismiss }: { open: boolean; onDismiss: () => void }) {
  if (!open) {
    return null
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      data-testid="cookie-strip"
      className="animate-slide-up fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white px-4 py-4 shadow-lg sm:py-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-gray-600">
          We use cookies to keep this demo page working and to see which sections people read.
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={onDismiss} className="btn btn-secondary">
            Decline
          </button>
          <button type="button" onClick={onDismiss} className="btn btn-primary">
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * The page's fixed surfaces — scroll progress, preloader, back-to-top, cookie
 * strip and the mobile action bar — as one island: five small behaviours that
 * all read window state and share the cookie-strip visibility, shipped
 * together so the static page carries no client JS of its own. The skip link
 * is static markup in `index.astro`.
 */
export default function Chrome() {
  const [cookieOpen, setCookieOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCookieOpen(true), COOKIE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <ScrollProgress />
      <Preloader />
      {!cookieOpen && <MobileCta />}
      <BackToTop />
      <CookieStrip open={cookieOpen} onDismiss={() => setCookieOpen(false)} />
    </>
  )
}
