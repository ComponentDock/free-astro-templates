interface WordmarkProps {
  /** Light treatment for the dark footer ground. */
  light?: boolean
  className?: string
}

/**
 * The house mark: three speech marks that overlap like a porch rail, drawn as
 * three bubbles in the brand indigo, the rose counter-colour and the indigo
 * tint. Drawn inline so no image request is made for the header, and redrawn
 * rather than shipped as an asset. Rendered statically inside the footer (no
 * hydration) and as part of the Navbar island.
 */
export default function Wordmark({ light = false, className }: WordmarkProps) {
  return (
    <span className={`flex items-center gap-2.5${className !== undefined ? ` ${className}` : ''}`}>
      <svg viewBox="0 0 44 32" aria-hidden="true" className="h-8 w-11 flex-none">
        <path d="M2 3h15a6 6 0 0 1 0 12H9l-7 6V3Z" fill="#4f46e5" className="opacity-90" />
        <path d="M15 11h15a6 6 0 0 1 0 12h-8l-7 6V11Z" fill="#f43f5e" className="opacity-90" />
        <path d="M28 19h4a6 6 0 0 1 0 6h-4v-6Z" fill="#a5b4fc" />
      </svg>
      <span
        className={`text-lg font-bold tracking-tight${light ? ' text-white' : ' text-gray-900'}`}
      >
        Veranda
      </span>
    </span>
  )
}
