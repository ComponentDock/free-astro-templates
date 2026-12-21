import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter — the footer's Travel Inspiration column form. The React
 * reference validates with a zod schema; this port runs the same single
 * rule imperatively with the reference's exact message so no schema
 * library ships with the island: an email-shaped value is required, a
 * valid submit replaces the form with the status panel.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string | undefined>(undefined)
  const [subscribed, setSubscribed] = useState(false)

  const handleChange = (value: string) => {
    setEmail(value)
    if (emailError) {
      setEmailError(undefined)
    }
  }

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p
        role="status"
        className="mt-4 rounded-lg bg-primary-900/40 px-4 py-3 text-sm font-medium text-primary-200"
      >
        Thanks for subscribing! Your first travel guide is on its way.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubscribe} noValidate className="mt-4">
      <label htmlFor="roamly-newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="roamly-newsletter-email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => handleChange(event.target.value)}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? 'roamly-newsletter-error' : undefined}
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Subscribe
        </button>
      </div>
      {emailError && (
        <p id="roamly-newsletter-error" className="mt-1.5 text-xs font-medium text-red-400">
          {emailError}
        </p>
      )}
    </form>
  )
}

export default Newsletter
