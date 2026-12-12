import { useEffect, useState } from 'react'
import { COOKIE } from '../content'

function ArrowUpIcon() {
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
      <path d="m5 12 7-7 7 7"></path>
      <path d="M12 19V5"></path>
    </svg>
  )
}

/**
 * 2 px brand bar: scrolled pixels over the scrollable height. A document
 * shorter than the viewport stays at zero instead of dividing by a negative
 * maximum.
 */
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

/**
 * Sheet over the page until the document has loaded. A document that is
 * already complete never fires another `load`, so readiness is read on mount
 * as well as listened for.
 */
function Preloader() {
  /* Starts hidden so the server render and the first client render agree;
     the mount effect drops the sheet if the document is still loading. */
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
      data-testid="preloader"
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-white"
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
      className={`fixed right-6 bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700${visible ? ' translate-y-0 opacity-100' : ' pointer-events-none translate-y-4 opacity-0'}`}
    >
      <ArrowUpIcon />
    </button>
  )
}

const DELAY_MS = 1500

/**
 * Consent strip: 1,500 ms after mount, once. The choice lives in component
 * state — the strip leaves the document and does not return this session.
 */
function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  if (dismissed || !visible) {
    return null
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg sm:p-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row lg:px-8">
        <p className="text-sm text-gray-600">{COOKIE.text}</p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            {COOKIE.decline}
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            {COOKIE.accept}
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * The page's fixed surfaces — scroll progress, preloader, back-to-top and
 * cookie strip — as one island: four small behaviours that all read window
 * state, shipped together so the static page carries no client JS of its
 * own. The skip link and the mobile action bar are static markup.
 */
export default function Chrome() {
  return (
    <>
      <ScrollProgress />
      <Preloader />
      <BackToTop />
      <CookieConsent />
    </>
  )
}
