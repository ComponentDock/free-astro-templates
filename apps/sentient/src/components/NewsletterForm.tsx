import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

/**
 * NewsletterForm — the footer's subscribe widget: an email input whose
 * submit blocks on a `role="alert"` error until the address matches, then
 * swaps the form for the success message (client-only; the server render
 * ships the form). Mounted inside `Footer.astro` next to the static
 * "Stay Updated" heading.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p className="mt-4 rounded-lg border border-accent-500/30 bg-accent-500/10 px-4 py-3 text-sm text-accent-300">
        Thanks for subscribing! Watch your inbox.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none"
        />
        <Button type="submit" size="sm" className="shrink-0">
          Subscribe
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </form>
  )
}

export default NewsletterForm
