import { useState, type SubmitEvent } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@free-astro-templates/ui'
import { emailInputId, emailLabel, emailPlaceholder, subscribeLabel, thanksMessage } from '../data'

/**
 * Newsletter island — the subscribe behaviour lives here: any
 * non-whitespace address replaces the form with a `role="status"`
 * confirmation; an empty submit is suppressed silently (the reference's
 * behaviour) and leaves the form mounted. The heading and blurb around
 * it are static footer markup.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email.trim().length > 0) {
      setSubscribed(true)
      setEmail('')
    }
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-4 text-sm text-primary-400">
        {thanksMessage}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <label htmlFor={emailInputId} className="sr-only">
        {emailLabel}
      </label>
      <input
        id={emailInputId}
        type="email"
        placeholder={emailPlaceholder}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
      />
      <Button type="submit" aria-label={subscribeLabel} className="h-auto px-4 py-2.5">
        <Send className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  )
}
