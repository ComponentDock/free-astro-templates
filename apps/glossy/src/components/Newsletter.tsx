import { useState, type SubmitEvent } from 'react'
import { Send } from 'lucide-react'
import { newsletterError, newsletterPlaceholder, newsletterSuccess } from '../data'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Newsletter island (`client:load`, mounted inside `Footer.astro`) —
 * the reference's regex validation: an empty/malformed address
 * surfaces an inline `role="alert"` wired to the input via
 * `aria-describedby`/`aria-invalid` (the form stays mounted), a valid
 * one REPLACES the form with a `role="status"` confirmation.
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email)) {
      setError(newsletterError)
      return
    }
    setError(null)
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-5 text-sm font-semibold text-brand">
        {newsletterSuccess}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-stretch">
        <input
          id="newsletter-email"
          type="text"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (error) setError(null)
          }}
          placeholder={newsletterPlaceholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'newsletter-error' : undefined}
          className="h-[50px] w-full rounded-none border border-inputborder bg-white px-4 text-sm text-heading placeholder:text-body focus:border-brand focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="ml-2 flex items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-heading"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p id="newsletter-error" role="alert" className="mt-2 text-xs text-brand">
          {error}
        </p>
      )}
    </form>
  )
}

export default Newsletter
