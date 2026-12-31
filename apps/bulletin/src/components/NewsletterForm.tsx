import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import {
  emailLabel,
  emailPlaceholder,
  invalidEmailMessage,
  newsletterBlurb,
  newsletterTitle,
  subscribeLabel,
  successMessage,
} from '../data'

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Newsletter widget: full-width field input, 54px square accent
    subscribe button, regex validation with per-field error and success
    state (reference: .newsletter-widget + .newsletter-btn w-100). The zod
    schema of the reference is replaced by the repo's regex helper —
    identical behaviour, no extra dependency (tidbit/bullion precedent). */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setError(invalidEmailMessage)
      setSubscribed(false)
      return
    }
    setError(null)
    setSubscribed(true)
    setEmail('')
  }

  return (
    <div className="bg-mist p-8">
      <h4 className="text-lg font-bold">{newsletterTitle}</h4>
      <p className="mt-3 mb-5 text-sm leading-relaxed text-meta">{newsletterBlurb}</p>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          {emailLabel}
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (error) setError(null)
          }}
          placeholder={emailPlaceholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'newsletter-error' : undefined}
          className="h-[54px] w-full bg-field px-5 text-center text-xs text-ink italic outline-none placeholder:text-meta focus:border focus:border-accent"
        />
        <Button type="submit" className="mt-4 h-[54px] w-full rounded-none text-lg font-semibold">
          {subscribeLabel}
        </Button>
      </form>
      {error ? (
        <p id="newsletter-error" role="alert" className="mt-3 text-xs text-red-600">
          {error}
        </p>
      ) : null}
      {subscribed ? (
        <p role="status" className="mt-3 text-xs font-medium text-accent">
          {successMessage}
        </p>
      ) : null}
    </div>
  )
}

export default NewsletterForm
