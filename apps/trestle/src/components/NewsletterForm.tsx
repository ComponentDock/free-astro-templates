import { useState, type SubmitEvent } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * NewsletterForm — the third React island: the footer subscribe form
 * validates the email (`role="alert"` on invalid, `role="status"` on
 * success) and clears the input — behaviour static markup cannot
 * provide. The footer columns around it live in the static
 * `Footer.astro`. lucide ArrowRight geometry inlined as SVG.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-4 flex items-center" noValidate>
        <label htmlFor="subscribe-email" className="sr-only">
          Email address
        </label>
        <input
          id="subscribe-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="w-full rounded-l-sm border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-10 shrink-0 items-center justify-center rounded-r-sm bg-brand px-4 text-ink transition-colors hover:bg-brand-dark"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            {/* lucide ArrowRight */}
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </button>
      </form>
      {status === 'error' && (
        <p role="alert" className="mt-2 text-sm text-red-300">
          Please enter a valid email address.
        </p>
      )}
      {status === 'success' && (
        <p role="status" className="mt-2 text-sm text-brand">
          Thanks for subscribing!
        </p>
      )}
    </>
  )
}
