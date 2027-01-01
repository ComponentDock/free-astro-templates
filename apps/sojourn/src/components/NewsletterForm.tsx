import { useState, type SyntheticEvent } from 'react'
import { emailPlaceholder, subscribeError, subscribeLabel, subscribeSuccess } from '../data'
import { Button } from '@free-astro-templates/ui'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Sidebar newsletter form (React island — it owns the input value and the
    validation status; the widget around it is static `.astro`). */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubscribe = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus(EMAIL_PATTERN.test(email) ? 'success' : 'error')
  }

  return (
    <form onSubmit={handleSubscribe} className="mt-5" noValidate>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={emailPlaceholder}
        aria-label={emailPlaceholder}
        aria-invalid={status === 'error'}
        className="w-full border border-soft bg-white px-4 py-2.5 text-sm text-ink outline-none placeholder:text-meta focus:border-brand"
      />
      <Button
        type="submit"
        className="mt-3 w-full rounded-none text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-brand"
      >
        {subscribeLabel}
      </Button>
      {status === 'success' && (
        <p role="status" className="mt-3 text-sm text-brand">
          {subscribeSuccess}
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {subscribeError}
        </p>
      )}
    </form>
  )
}
