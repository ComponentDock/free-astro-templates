import { useState, type SubmitEvent } from 'react'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

/**
 * Newsletter — the footer's email form (island): the reference's
 * `noValidate` form validates against EMAIL_PATTERN on submit → an
 * error paragraph with `role="alert"` and `aria-invalid` on the input,
 * or the success state replacing the form ("Thanks for subscribing!").
 * The exported HTML ships the INITIAL state only (the form) — the success
 * text never appears in the static output. Typed `SubmitEvent<HTMLFormElement>`
 * — the legacy handler type is deprecated in React 19 — same behaviour
 * as the reference. The footer chrome around it (wordmark, blurb,
 * navigation links, contact rows, © bar) is static `.astro`; only this
 * form needs JS.
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('A valid email address is required.')
      return
    }
    setError('')
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p className="mt-4 rounded-lg border border-brand/40 bg-brand/10 px-4 py-3 text-sm text-brand">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubscribe} noValidate className="mt-4">
      <label htmlFor="newsletter-email" className="block text-sm font-medium text-gray-300">
        Your Email Address
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="jane@example.com"
          aria-invalid={Boolean(error)}
          className="w-full rounded-lg border border-gray-600 bg-gray-800 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-brand px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-dark"
        >
          Subscribe
        </button>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      ) : null}
    </form>
  )
}

export default Newsletter
