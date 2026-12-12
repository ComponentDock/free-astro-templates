import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { FOOTER } from '../content'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Newsletter form: inline validation, inline confirmation, no network call
 * and no navigation — a real submit would reload a static page, so the
 * behaviour has to live in an island. The footer shell around it is static
 * `.astro` markup.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL.test(email)) {
      setError(FOOTER.newsletter.invalid)
      setSent(false)
      return
    }
    setError(null)
    setSent(true)
    setEmail('')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={FOOTER.newsletter.placeholder}
          aria-invalid={error !== null}
          aria-describedby={error !== null ? 'newsletter-error' : undefined}
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
        >
          {FOOTER.newsletter.action}
        </button>
      </div>
      {error !== null && (
        <p id="newsletter-error" role="alert" className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
      {sent && (
        <p role="status" className="mt-2 text-xs text-green-400">
          {FOOTER.newsletter.success}
        </p>
      )}
    </form>
  )
}
