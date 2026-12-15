import { useState, type SubmitEvent } from 'react'

/**
 * NewsletterForm — a React island: the footer's controlled newsletter
 * input with empty-address validation — an error `role="alert"` or a
 * confirmation `role="status"` naming the address. The footer columns
 * and credit stay static `.astro` around it.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<{ tone: 'error' | 'ok'; message: string } | null>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = email.trim()
    if (address === '') {
      setStatus({ tone: 'error', message: 'Please enter your email address.' })
      return
    }
    setStatus({ tone: 'ok', message: `Thanks — ${address} is subscribed to Manorly news.` })
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="h-12 w-full rounded-sm border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
      />
      <button
        type="submit"
        className="mt-3 h-12 w-full rounded-sm bg-brand text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-ink"
      >
        Subscribe
      </button>
      {status && (
        <p
          role={status.tone === 'error' ? 'alert' : 'status'}
          className={
            status.tone === 'error' ? 'mt-3 text-sm text-brand' : 'mt-3 text-sm text-white/80'
          }
        >
          {status.message}
        </p>
      )}
    </form>
  )
}
