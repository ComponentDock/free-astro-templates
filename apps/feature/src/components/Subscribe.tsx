import { useState, type SubmitEvent } from 'react'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

/**
 * Subscribe island (`client:load`) — the sidebar's newsletter card. The
 * reference validates the email client-side: invalid → `role="alert"` with
 * `aria-invalid` on the input, valid → the form swaps for a `role="status"`
 * thank-you. The static export ships the untouched form.
 */
export function Subscribe() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email)) {
      setStatus('error')
      return
    }
    setStatus('success')
  }

  return (
    <div className="bg-card-100 p-8">
      <h3 className="mb-8 text-center font-serif text-xl italic text-ink-heading after:mx-auto after:mt-[15px] after:block after:h-[2px] after:w-[50px] after:bg-brand-500 dark:text-gray-100">
        Subscribe to our newsletter
      </h3>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col items-center gap-4">
        <label htmlFor="feature-email" className="sr-only">
          Email address
        </label>
        <input
          id="feature-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          aria-invalid={status === 'error'}
          className="w-full border-2 border-white bg-white px-4 py-3 text-center outline-none transition-colors focus:border-brand-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-brand-500 px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-600 sm:w-auto"
        >
          Subscribe
        </button>
        {status === 'error' && (
          <p role="alert" className="text-sm text-red-600">
            Please enter a valid email address.
          </p>
        )}
        {status === 'success' && (
          <p role="status" className="text-sm text-brand-600">
            Thanks for subscribing!
          </p>
        )}
      </form>
    </div>
  )
}

export default Subscribe
