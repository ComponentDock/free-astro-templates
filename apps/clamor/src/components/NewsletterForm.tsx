import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import { emailError, emailPlaceholder, subscribeLabel, subscribeSuccess } from '../data'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* Newsletter subscribe form (React island — validation + success state;
   the footer column around it is static `Footer.astro`). On a valid
   submit the form is replaced by the confirmation message. */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailPattern.test(email)) {
      setError(emailError)
      return
    }
    setError('')
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-5 font-semibold text-brand">
        {subscribeSuccess}
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-5">
      <label htmlFor="clamor-newsletter-email" className="sr-only">
        {emailPlaceholder}
      </label>
      <input
        id="clamor-newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={emailPlaceholder}
        aria-invalid={error ? true : undefined}
        className="w-full rounded-full border-2 border-black/[0.01] bg-surface px-5 py-3 text-sm text-ink outline-none placeholder:text-gray-400 focus:border-brand"
      />
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
      <Button type="submit" variant="primary" className="mt-4 w-full rounded-full">
        {subscribeLabel}
      </Button>
    </form>
  )
}
