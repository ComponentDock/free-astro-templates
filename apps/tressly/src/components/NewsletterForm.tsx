import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { sendPaths } from './glyphs'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * NewsletterForm — the footer's subscribe form (island) inside the static
 * `#contact` footer. The reference validates on submit: a malformed email
 * keeps the form and shows a `role="alert"` error, a valid one swaps the
 * form for the `role="status"` confirmation and clears the input.
 * `noValidate` — no native constraint validation. The footer's brand,
 * quick menu and credit lines ship as `.astro` markup — no behaviour there.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubscribed(true)
    setEmail('')
  }

  return subscribed ? (
    <p
      role="status"
      className="mt-6 rounded-lg bg-leaf-500 px-4 py-3 text-sm font-medium text-white"
    >
      Thanks for subscribing — see you in your inbox!
    </p>
  ) : (
    <form onSubmit={handleSubmit} noValidate className="mt-6">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-gray-400 focus:border-leaf-400 focus:outline-none"
        />
        <Button
          type="submit"
          className="shrink-0 rounded-lg bg-leaf-500 px-4 text-white hover:bg-leaf-600"
        >
          Subscribe <Glyph paths={sendPaths} className="h-4 w-4" />
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-leaf-300">
          {error}
        </p>
      )}
    </form>
  )
}

export default NewsletterForm
