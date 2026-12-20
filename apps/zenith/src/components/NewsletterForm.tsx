import { useState, type SubmitEvent } from 'react'
import { Glyph } from './Glyph'

/**
 * Newsletter signup — the footer's React island (the surrounding footer is
 * static `.astro` markup). The submit swaps the form for the subscribed
 * confirmation, exactly like the reference: the input carries `required`, so
 * an empty submit never reaches the handler. lucide's Send geometry is
 * inlined via Glyph.
 */
const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
]

export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p className="mt-4 rounded-lg bg-gray-800 px-4 py-3 text-sm text-primary-300">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-3">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Enter your email"
        className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
      >
        Subscribe
        <Glyph paths={sendPaths} className="h-4 w-4" />
      </button>
    </form>
  )
}

export default NewsletterForm
