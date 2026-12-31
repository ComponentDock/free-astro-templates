import { useId, useState, type SubmitEvent } from 'react'
import { Mail } from 'lucide-react'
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

/** Newsletter form island mounted in the footer column: client-side email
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
    <form onSubmit={handleSubmit} noValidate className="mt-6">
      <label htmlFor={inputId} className="sr-only">
        {newsletterLabel}
      </label>
      <div className="flex">
        <div className="flex flex-1 items-center gap-2 border border-white/20 bg-white/5 px-4 focus-within:border-brand">
          <Mail className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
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
            className="h-12 w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
        </div>
        <Button
          type="submit"
          className="h-12 rounded-[3px] bg-brand px-7 text-xs font-bold uppercase tracking-[0.25em] text-white hover:bg-white hover:text-brand"
        >
          {newsletterSubmitLabel}
        </Button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-3 text-xs text-red-400">
          {error}
        </p>
      ) : null}
      {subscribed ? (
        <p role="status" className="mt-3 text-xs font-medium text-emerald-400">
          {newsletterSuccess}
        </p>
      ) : null}
    </form>
  )
}

export default NewsletterForm
