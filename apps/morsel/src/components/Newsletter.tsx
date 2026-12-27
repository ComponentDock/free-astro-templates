import { useState, type SubmitEvent } from 'react'
import { Mail } from 'lucide-react'
import { z } from 'zod'
import { subscribePlaceholder } from '../data'

/**
 * Two-tier schema matching the reference messages exactly (zod v4:
 * `z.string().email()` is deprecated and would surface an astro check
 * hint, so the email check pipes in): empty → "Please enter your
 * email", malformed → "Please enter a valid email". Verified against
 * zod 4.6.7 — the pipe stops at the first failing stage.
 */
const subscribeSchema = z.object({
  email: z
    .string()
    .min(1, 'Please enter your email')
    .pipe(z.email({ message: 'Please enter a valid email' })),
})

/**
 * Newsletter island (`client:load`, mounted inside `Footer.astro`) —
 * zod-validated email: invalid submissions surface an inline
 * `role="alert"` message, a valid one adds a `role="status"`
 * confirmation while the form stays mounted (the reference keeps it,
 * with the input cleared).
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleChange = (value: string) => {
    setEmail(value)
    if (error) {
      setError(null)
    }
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = subscribeSchema.safeParse({ email })
    if (!result.success) {
      setError(result.error.issues[0]!.message)
      setSuccess(null)
      return
    }
    setSuccess('Thanks! You are subscribed to the Morsel newsletter.')
    setEmail('')
    setError(null)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5">
      <div className="relative">
        <label htmlFor="subscribe-email" className="sr-only">
          Email address
        </label>
        <input
          id="subscribe-email"
          type="email"
          value={email}
          onChange={(event) => handleChange(event.target.value)}
          placeholder={subscribePlaceholder}
          className="h-[50px] w-full rounded-none bg-input-bg px-4 pr-14 text-sm text-ink shadow-[0_0_1px_#bbb] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand/40"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand/90"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-500">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="mt-3 text-sm text-green-600">
          {success}
        </p>
      )}
    </form>
  )
}

export default Newsletter
