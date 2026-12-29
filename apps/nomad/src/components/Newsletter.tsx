import { useState, type SubmitEvent } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Newsletter island — the only interactive widget in the sidebar: email
 * validation with an inline error (`role="alert"`) and a success
 * confirmation (`role="status"`) that replaces the form.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      setSubscribed(false)
      return
    }
    setError(null)
    setSubscribed(true)
  }

  return (
    <div className="sidebar-box subs-wrap mb-10 bg-coral p-6 text-white">
      <h3 className="mb-3 text-2xl font-semibold text-white">Subscribe to our Newsletter</h3>
      <p className="mb-6 text-sm text-white/80">
        Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.
      </p>
      {subscribed ? (
        <p role="status" className="text-sm font-semibold text-white">
          You&rsquo;re subscribed! Check your inbox to confirm.
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            aria-invalid={error !== null}
            className="w-full border border-white/40 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
          />
          <button
            type="submit"
            className="w-full bg-white py-3 text-sm font-medium text-black transition-colors hover:text-coral"
          >
            Subscribe
          </button>
          {error && (
            <p role="alert" className="text-sm font-semibold text-white">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
