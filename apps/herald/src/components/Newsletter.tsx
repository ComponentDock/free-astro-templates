import { useState, type SubmitEvent } from 'react'
import { newsletterError, newsletterPlaceholder, newsletterSuccess, subscribeLabel } from '../data'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Newsletter island (`client:load`, mounted inside `SidebarTwo.astro`)
 * — the reference's regex validation: a malformed address surfaces an
 * inline `role="alert"` wired to the input via `aria-describedby` /
 * `aria-invalid` (the form stays mounted), a valid one REPLACES the
 * form with a `role="status"` confirmation.
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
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
      <p role="status" className="mt-5 text-sm font-semibold text-primary">
        {newsletterSuccess}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubscribe} className="mx-auto mt-5 max-w-[400px]">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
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
        className="h-[35px] w-full rounded-[3px] border border-[#ccc] px-4 text-xs text-[#111] placeholder:text-ash focus:border-primary focus:outline-none"
      />
      <button
        type="submit"
        className="mt-4 h-[30px] w-full rounded-[2px] border border-primary bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-primary"
      >
        {subscribeLabel}
      </button>
      {error && (
        <p id="newsletter-error" role="alert" className="mt-2 text-xs text-accent">
          {error}
        </p>
      )}
    </form>
  )
}

export default Newsletter
