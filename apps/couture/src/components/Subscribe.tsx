import { useState, type SubmitEvent } from 'react'
import { cn } from '@free-astro-templates/ui'

/**
 * Subscribe — the black newsletter band's form (island): the reference's
 * required-only email form swaps to a success paragraph (`role="status"`)
 * on submit. Typed `SubmitEvent<HTMLFormElement>` — the legacy handler type
 * is deprecated in React 19 — same behaviour as the reference. The exported
 * HTML ships the INITIAL state only (the untouched form): the success text
 * never appears in the static output. The band chrome (heading) is static
 * `.astro`; only this form needs JS.
 */
export function Subscribe() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p role="status" className="mt-8 text-lg text-brand">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
      <label htmlFor="subscribe-email" className="sr-only">
        Email address
      </label>
      <input
        id="subscribe-email"
        type="email"
        required
        placeholder="Enter email address"
        className={cn(
          'h-12 w-full flex-1 border border-white/30 bg-transparent px-4 text-sm text-white',
          'placeholder:text-white/50 focus:border-brand focus:outline-none',
        )}
      />
      <button
        type="submit"
        className={cn(
          'h-12 bg-brand px-6 font-display text-sm font-bold uppercase tracking-widest',
          'text-black transition-colors hover:bg-brand-deep',
        )}
      >
        Subscribe
      </button>
    </form>
  )
}

export default Subscribe
