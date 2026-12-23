import { useState, type SubmitEvent } from 'react'
import Glyph from './Glyph'
import { sendPaths } from './glyphs'

/**
 * Newsletter — the footer's Newsletter widget form (island). The React
 * reference keeps an `email` value and marks the widget subscribed on any
 * non-empty submit, clearing the input; this port does exactly that — an
 * empty submit leaves the form untouched, a filled submit swaps the form
 * for the confirmation line. No schema library ships with the island (the
 * reference's rule is a plain non-empty check, not an email format rule).
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleChange = (value: string) => {
    setEmail(value)
  }

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  if (subscribed) {
    return <p className="mt-3 text-sm font-semibold text-green-400">Thanks for subscribing!</p>
  }

  return (
    <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Enter Email"
        className="w-full rounded-lg border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-brand focus:ring-2 focus:ring-brand/40"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-brand-dark text-white transition-opacity hover:opacity-90"
      >
        <Glyph paths={sendPaths} className="h-4 w-4" />
      </button>
    </form>
  )
}

export default Newsletter
