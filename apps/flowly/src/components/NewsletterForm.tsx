import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter signup — the footer's React island. The surrounding footer is
 * static `.astro` markup; this island owns the controlled email input and
 * clears it on submit (native `type="email" required` handles validation).
 * Send lucide geometry inlined as SVG paths.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex items-stretch">
      <label htmlFor="flowly-newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="flowly-newsletter"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="h-12 min-w-0 flex-1 rounded-full border border-white/25 bg-transparent px-5 text-sm text-white placeholder:text-white/50 focus:border-primary-400 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="ml-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-white hover:text-primary-600"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
          <path d="m21.854 2.147-10.94 10.939" />
        </svg>
      </button>
    </form>
  )
}
