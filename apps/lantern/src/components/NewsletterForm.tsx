import { useId, useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import {
  newsletterError,
  newsletterLabel,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
} from '../data'

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Newsletter form island mounted in the dark footer: client-side email
 *  validation with an error/success state (repo convention: the regex
 *  helper, no zod dependency — behaviour identical to the reference). */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)
  const inputId = useId()
  const errorId = `${inputId}-error`

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setError(newsletterError)
      setSubscribed(false)
      return
    }
    setError(null)
    setSubscribed(true)
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 max-w-md px-4">
      <label htmlFor={inputId} className="sr-only">
        {newsletterLabel}
      </label>
      <input
        id={inputId}
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
          if (error) setError(null)
        }}
        placeholder={newsletterPlaceholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="h-[45px] w-full border border-white/40 bg-transparent px-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-brand focus:outline-none"
      />
      <Button
        type="submit"
        className="mt-4 h-[45px] w-full rounded-[2px] border border-white/40 bg-transparent text-xs font-semibold uppercase tracking-[0.2em] text-white hover:border-brand hover:bg-brand hover:text-ink"
      >
        {newsletterSubmitLabel}
      </Button>
      {error ? (
        <p id={errorId} role="alert" className="mt-3 text-xs font-medium text-tag-red">
          {error}
        </p>
      ) : null}
      {subscribed ? (
        <p role="status" className="mt-3 text-xs font-medium text-tag-green">
          {newsletterSuccess}
        </p>
      ) : null}
    </form>
  )
}

export default NewsletterForm
