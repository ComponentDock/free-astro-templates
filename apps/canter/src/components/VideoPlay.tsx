import { useState } from 'react'

/**
 * Video play toggle — the play button reveals a one-line description without
 * navigating anywhere, which is behaviour static markup cannot provide. The
 * section heading and copy live in the static `AboutVideo.astro`.
 */
export default function VideoPlay() {
  const [shown, setShown] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setShown((current) => !current)}
        className="mt-8 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-wide text-brand"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-ink">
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
            <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path>
          </svg>
        </span>
        Play the video
      </button>
      {shown && (
        <p className="mt-4 text-sm font-light text-muted dark:text-gray-400">
          Horse training fundamentals with our expert riders.
        </p>
      )}
    </>
  )
}
