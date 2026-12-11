import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter subscribe island — the email input must clear on submit without
 * navigating away, which is behaviour static markup cannot provide. The
 * column heading lives in the static `Footer.astro`.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-stretch gap-2">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="h-11 min-w-0 flex-1 rounded-md border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-black focus:outline-none"
        />
        <button
          type="submit"
          className="flex h-11 items-center gap-2 rounded-md bg-black px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
        >
          Send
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
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </form>
  )
}
