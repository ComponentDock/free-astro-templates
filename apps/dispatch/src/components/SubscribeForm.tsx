import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'
import { Glyph } from './Glyph'
import { arrowRightPaths } from './glyphs'

const emailSchema = z.email({ message: 'Please enter a valid email address.' })

/**
 * SubscribeForm island (`client:load`, mounted in the footer's dark
 * subscribe panel) — zod validates the email on submit (noValidate form):
 * invalid → `role="alert"` error + `aria-invalid` on the input, valid →
 * the form swaps for a `role="status"` thank-you; typing after an error
 * clears it. The export ships the untouched form.
 */
export function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = emailSchema.safeParse(email)
    if (!result.success) {
      setError(result.error.issues[0]!.message)
      return
    }
    setError(null)
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="font-display text-sm font-medium text-accent">
        Thanks for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative">
      <label htmlFor="subscribe-email" className="sr-only">
        Email address
      </label>
      <input
        id="subscribe-email"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
          if (error) setError(null)
        }}
        placeholder="Your email"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'subscribe-error' : undefined}
        className="w-full border-b border-subline bg-transparent pb-2 pr-10 font-display text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-white"
      />
      {error && (
        <p id="subscribe-error" role="alert" className="mt-2 text-xs font-medium text-red-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        aria-label="Subscribe"
        className="absolute top-0 right-0 text-white transition-colors hover:text-accent"
      >
        <Glyph entries={arrowRightPaths} className="h-5 w-5" />
      </button>
    </form>
  )
}

export default SubscribeForm
