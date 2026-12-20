import { useState, type SubmitEvent } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * FooterSignup — the footer's mini newsletter card is static `.astro`
 * (Footer.astro); only the card's interactive interior (the validating
 * form plus its error / success states, which swap across the card's two
 * columns) is a React island, mirroring the reference's Footer state
 * (email / error / subscribed).
 */
export function FooterSignup() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    setSubscribed(true)
  }

  return (
    <>
      <div>
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
          Join Our Newsletter
        </h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Get 15% off your first order and stay updated on new arrivals.
        </p>
        {error && (
          <p role="alert" className="mt-2 text-sm text-red-500">
            {error}
          </p>
        )}
        {subscribed && (
          <p
            role="status"
            className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
          >
            Thanks for subscribing!
          </p>
        )}
      </div>
      {!subscribed && (
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-sm flex-col gap-3 sm:flex-row"
          noValidate
        >
          <label htmlFor="footer-email" className="sr-only">
            Footer email address
          </label>
          <input
            id="footer-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            aria-invalid={error ? true : undefined}
            className="h-11 flex-1 rounded-lg border border-gray-300 bg-white px-4 text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />
          <button
            type="submit"
            className="h-11 rounded-lg bg-primary-600 px-6 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            Subscribe
          </button>
        </form>
      )}
    </>
  )
}

export default FooterSignup
