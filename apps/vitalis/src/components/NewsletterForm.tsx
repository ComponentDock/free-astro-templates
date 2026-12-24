import { useState, type SubmitEvent } from 'react'
import Glyph from './Glyph'
import { sendPaths } from './glyphs'

/**
 * NewsletterForm — the footer's Subscribe column form (island): an email
 * input + aria-labelled submit (Send glyph) whose submit swaps the form
 * for the `role="status"` "Thank you for subscribing!" confirmation, exactly
 * as the reference's useState swap does. The footer shell around it is
 * static `.astro`.
 */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-4 rounded bg-brand/10 px-4 py-3 text-sm text-brand">
        Thank you for subscribing!
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubscribe}
      className="mt-4 flex overflow-hidden rounded border border-gray-600"
    >
      <label htmlFor="subscribe-email" className="sr-only">
        Email
      </label>
      <input
        id="subscribe-email"
        type="email"
        required
        placeholder="Email"
        className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex items-center bg-brand px-4 text-white transition-colors hover:bg-brand-dark"
      >
        <Glyph paths={sendPaths} className="h-4 w-4" />
      </button>
    </form>
  )
}

export default NewsletterForm
