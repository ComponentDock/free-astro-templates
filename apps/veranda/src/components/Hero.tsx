import { useEffect, useRef, useState, type RefObject } from 'react'
import { HERO_PHRASES, HERO_STATS } from '../content'
import { useReducedMotion } from '../lib/motion'

const PHRASE_MS = 3000

/** The cycle as an explicit map — no index arithmetic, no modulo, no fallback. */
const NEXT: Record<(typeof HERO_PHRASES)[number], (typeof HERO_PHRASES)[number]> = {
  'as a conversation': 'as a half-formed question',
  'as a half-formed question': "with someone else's reply",
  "with someone else's reply": 'as a conversation',
}

function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
    </svg>
  )
}

function CloseIcon() {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

/**
 * The two hero blobs drift with the page (0.15 down, −0.1 up) on top of their
 * CSS float animation, exactly as the reference's parallax handler does.
 */
function useParallax(factor: number) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current as HTMLDivElement
    const onScroll = () => {
      el.style.transform = `translateY(${Math.round(window.scrollY * factor)}px)`
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [factor])

  return ref
}

interface ModalProps {
  onClose: () => void
  closeRef: RefObject<HTMLButtonElement | null>
}

/**
 * The demo player. The iframe is only mounted while the modal is open, so no
 * third-party request happens before the visitor asks for it. Escape, the
 * close control and a backdrop click all dismiss it.
 */
function VideoModal({ onClose, closeRef }: ModalProps) {
  useEffect(() => {
    ;(closeRef.current as HTMLButtonElement).focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, closeRef])

  return (
    <div
      role="presentation"
      onClick={onClose}
      data-testid="video-backdrop"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Veranda tour"
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <CloseIcon />
        </button>
        <div className="aspect-video overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe
            title="Veranda tour"
            src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  )
}

/**
 * The hero: lavender-to-white gradient, two drifting blobs, the pulsing badge,
 * a two-line `h1` whose second line is gradient-filled and typed through three
 * phrases, three controls, the four-stat proof row and the one photograph.
 * The typewriter, the parallax and the video modal are all real behaviour, so
 * the whole hero is one island — the first phrase ships in the markup, so a
 * visitor with JavaScript disabled reads a complete sentence.
 */
export default function Hero() {
  const reduced = useReducedMotion()
  const [phrase, setPhrase] = useState<(typeof HERO_PHRASES)[number]>('as a conversation')
  const [videoOpen, setVideoOpen] = useState(false)
  const playRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const blobA = useParallax(0.15)
  const blobB = useParallax(-0.1)

  useEffect(() => {
    if (reduced) {
      return
    }
    const timer = setInterval(() => {
      setPhrase((current) => NEXT[current])
    }, PHRASE_MS)
    return () => clearInterval(timer)
  }, [reduced])

  const closeVideo = () => {
    setVideoOpen(false)
    ;(playRef.current as HTMLButtonElement).focus()
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div
          ref={blobA}
          data-parallax="0.15"
          className="animate-hero-float absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary-200/50 blur-3xl"
        />
        <div
          ref={blobB}
          data-parallax="-0.1"
          className="animate-hero-float-reverse absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-primary-100/40 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-20 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
            </span>
            14,000 builders, one front porch
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Every good idea starts <br />
            <span
              key={phrase}
              data-testid="hero-phrase"
              className="text-gradient animate-phrase-swap"
            >
              {phrase}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
            A home for people who think out loud — join a channel, ask the awkward question, get an
            answer from someone who has already solved it.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-base font-medium text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30"
            >
              Join the Community
              <ArrowRightIcon />
            </a>
            <a
              href="#discussions"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Browse Discussions
            </a>
            <button
              ref={playRef}
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-3 text-sm font-medium text-gray-700 hover:text-primary-600"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/25">
                <PlayIcon />
              </span>
              Watch Demo
            </button>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-gray-200 pt-10 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <dd className="text-3xl font-bold tabular-nums text-gray-900 lg:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm text-gray-600">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 lg:mt-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-2xl ring-1 ring-gray-200">
            <img
              src="https://picsum.photos/seed/veranda-1/1600/900"
              alt="Members of the community working through a problem together at a long table"
              className="h-auto w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>

      {videoOpen ? <VideoModal onClose={closeVideo} closeRef={closeRef} /> : null}
    </section>
  )
}
