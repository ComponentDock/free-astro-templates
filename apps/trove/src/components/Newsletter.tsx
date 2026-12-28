import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'
import { newsletterPlaceholder } from '../data'

/**
 * zod v4: `z.string().email()` is deprecated and would surface an
 * `astro check` hint, so the email check is the top-level `z.email` —
 * one message ("Please enter a valid email address.") for both the
 * empty and the malformed value, matching the reference's single-tier
 * message. Verified against the installed zod before use.
 */
const emailSchema = z.email({ message: 'Please enter a valid email address.' })

/**
 * Newsletter island (`client:load`, mounted inside `Footer.astro`) —
 * zod-validated email: an invalid submission surfaces an inline
 * `role="alert"` message; a valid one REPLACES the form with a
 * `role="status"` confirmation (the reference unmounts the form here).
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = emailSchema.safeParse(email)
    if (!result.success) {
      setError(result.error.issues[0]!.message)
      return
    }
    setError(null)
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-5 text-sm font-medium text-brand">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="mt-5">
        <div className="relative">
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
            placeholder={newsletterPlaceholder}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'newsletter-error' : undefined}
            className="w-full border border-white/20 bg-white/5 px-4 py-3 pr-28 text-sm text-white outline-none placeholder:text-white/40 focus:border-brand"
          />
          <button
            type="submit"
            className="brand-gradient absolute top-0 right-0 h-full px-5 text-xs font-light tracking-wide text-white uppercase transition-opacity hover:opacity-90"
          >
            Subscribe
          </button>
        </div>
      </form>
      {error && (
        <p id="newsletter-error" role="alert" className="mt-3 text-xs text-red-400">
          {error}
        </p>
      )}
    </>
  )
}

export default Newsletter
