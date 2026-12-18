import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
]

/**
 * Newsletter signup — the footer's React island. The surrounding footer is
 * static `.astro` markup; this island owns the controlled email input, the
 * subscribed state and the `role="status"` confirmation (an empty submit
 * does nothing, exactly like the reference). Send lucide geometry inlined.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email.trim().length > 0) {
      setSubscribed(true)
      setEmail('')
    }
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-4 text-sm text-primary-400">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
      />
      <Button type="submit" aria-label="Subscribe" className="h-auto px-4 py-2.5">
        <Glyph paths={sendPaths} className="h-4 w-4" />
      </Button>
    </form>
  )
}

export default NewsletterForm
