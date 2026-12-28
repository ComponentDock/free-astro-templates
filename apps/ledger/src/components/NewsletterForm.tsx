import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { newsletterErrorMessage, newsletterPlaceholder, newsletterSuccessMessage } from '../data'

/**
 * NewsletterForm island (`client:load`) — the one footer behaviour: an
 * empty or malformed address gets an inline error with
 * `aria-invalid="true"` (no confirmation), a valid one replaces the
 * form with a `role="status"` message. The rest of the footer is
 * static `.astro`.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(newsletterErrorMessage)
      return
    }
    setError(null)
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-6 text-[14px] text-footer-text">
        {newsletterSuccessMessage}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
          if (error) setError(null)
        }}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? 'newsletter-error' : undefined}
        placeholder={newsletterPlaceholder}
        className="h-12 w-full rounded-none border border-footer-border bg-transparent px-4 text-[13px] text-input-text placeholder:text-input-text focus:border-line focus:outline-none"
      />
      {error && (
        <p id="newsletter-error" role="alert" className="mt-2 text-[13px] text-brand">
          {error}
        </p>
      )}
      <button
        type="submit"
        aria-label="Subscribe"
        className="mt-6 flex h-12 w-[49px] items-center justify-center bg-brand text-white transition-colors hover:bg-ink"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  )
}

export default NewsletterForm
