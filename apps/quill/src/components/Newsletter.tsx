import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'

const emailSchema = z.email({ message: 'Please enter a valid email address.' })

/**
 * Newsletter island (`client:load`, mounted inside `Footer.astro`) —
 * zod-validated email: invalid submissions surface an inline error
 * wired to the input via `aria-describedby`/`aria-invalid`, a valid one
 * replaces the form with a `role="status"` confirmation.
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

  return (
    <>
      {subscribed ? (
        <p role="status" className="mt-5 text-sm font-medium text-brand">
          Thanks for subscribing!
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 flex gap-2">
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
            placeholder="Your email"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'newsletter-error' : undefined}
            className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-brand"
          />
          <button
            type="submit"
            className="brand-gradient shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide uppercase text-white transition-opacity hover:opacity-90"
          >
            Subscribe
          </button>
        </form>
      )}
      {error && (
        <p id="newsletter-error" role="alert" className="mt-3 text-xs text-red-400">
          {error}
        </p>
      )}
    </>
  )
}

export default Newsletter
