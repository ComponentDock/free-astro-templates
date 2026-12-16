import { useState, type SubmitEvent } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * NewsletterForm — a React island: the footer's controlled email
 * field. Submit is prevented (demo only, no backend); an invalid
 * address shows an error, a valid one a success message.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setStatus('error')
      return
    }
    setStatus('success')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setStatus('idle')
          }}
          placeholder="Email address"
          className="h-11 w-full rounded-md border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
        />
        <button
          type="submit"
          className="h-11 shrink-0 rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Subscribe
        </button>
      </div>
      <p aria-live="polite" className="mt-3 text-sm">
        {status === 'error' && (
          <span className="text-red-400">Please enter a valid email address.</span>
        )}
        {status === 'success' && (
          <span className="text-green-400">Thanks! You&rsquo;ve been subscribed.</span>
        )}
      </p>
    </form>
  )
}
