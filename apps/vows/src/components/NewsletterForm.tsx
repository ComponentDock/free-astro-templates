import { useState, type SubmitEvent } from 'react'
import { Glyph } from './Glyph'

const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
]

/**
 * Newsletter signup — the footer's React island (the surrounding footer is
 * static `.astro` markup). The submit swaps the form for the subscribed
 * confirmation, exactly like the reference: the input carries `required`, so
 * an empty submit never reaches the handler. Send lucide geometry inlined.
 */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p className="mt-4 rounded-full bg-primary-600/20 px-4 py-2.5 text-sm text-primary-300">
        Thanks for subscribing — wedding inspiration is on its way!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        required
        placeholder="Enter your email"
        className="w-full min-w-0 rounded-full border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700"
      >
        <Glyph paths={sendPaths} className="h-4 w-4" />
      </button>
    </form>
  )
}

export default NewsletterForm
