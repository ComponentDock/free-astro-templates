import { useId, useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import {
  contactEmailLabel,
  contactEmailPlaceholder,
  contactInvalidMessage,
  contactMessageLabel,
  contactMessagePlaceholder,
  contactNameLabel,
  contactNamePlaceholder,
  contactSubmitLabel,
  contactSuccessMessage,
} from '../data'

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Contact form island (`client:load`): validated name/email/message form
 *  with a success state. The section shell (heading, intro, contact
 *  details) is static `.astro`; only this form ships client JS. */
export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const nameId = useId()
  const emailId = useId()
  const messageId = useId()

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (name.trim() === '' || !isValidEmail(email) || message.trim() === '') {
      setError(contactInvalidMessage)
      setSent(false)
      return
    }
    setError(null)
    setSent(true)
  }

  const inputClasses =
    'w-full rounded border border-gray-200 bg-mist px-4 py-3 text-sm text-ink placeholder:text-meta focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'

  if (sent) {
    return (
      <p
        role="status"
        className="rounded-lg bg-frost px-6 py-8 text-center text-sm font-medium text-accent"
      >
        {contactSuccessMessage}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor={nameId}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-body"
        >
          {contactNameLabel}
        </label>
        <input
          id={nameId}
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={contactNamePlaceholder}
          className={inputClasses}
        />
      </div>
      <div>
        <label
          htmlFor={emailId}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-body"
        >
          {contactEmailLabel}
        </label>
        <input
          id={emailId}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={contactEmailPlaceholder}
          className={inputClasses}
        />
      </div>
      <div>
        <label
          htmlFor={messageId}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-body"
        >
          {contactMessageLabel}
        </label>
        <textarea
          id={messageId}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={contactMessagePlaceholder}
          className={inputClasses}
        />
      </div>
      {error ? (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
      <Button type="submit">{contactSubmitLabel}</Button>
    </form>
  )
}

export default ContactForm
