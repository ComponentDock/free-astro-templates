import { useState, type SyntheticEvent } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Newsletter island (`client:load`) — the widget sidebar's dark newsletter
 * card form. Client-side email validation: invalid input raises
 * `role="alert"`, a valid address swaps the form for a `role="status"`
 * thank-you. The static export ships the untouched form (no status or alert
 * regions); the card around it (heading, blurb, overlay) is static `.astro`.
 */
export function WidgetNewsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubscribed(true)
    setEmail('')
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-5 text-sm text-white">
        Thank you for subscribing — see you in your inbox!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5">
      <label htmlFor="widget-newsletter-email" className="sr-only">
        Newsletter email
      </label>
      <input
        id="widget-newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email Address"
        className="w-full border-b border-white/40 bg-transparent py-2 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
      />
      {error && (
        <p role="alert" className="mt-2 text-sm text-white">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="mt-4 w-full rounded-full bg-white py-2.5 text-sm font-medium text-black transition-colors hover:text-sky-500"
      >
        Subscribe
      </button>
    </form>
  )
}

export default WidgetNewsletter
