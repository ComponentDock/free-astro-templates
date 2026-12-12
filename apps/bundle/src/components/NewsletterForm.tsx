import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter signup — the footer's React island. The surrounding footer is
 * static `.astro` markup; this island owns the controlled email input and
 * clears it on submit (native `type="email" required` handles validation),
 * so the page never reloads. Send lucide geometry inlined as SVG paths.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Newsletter subscription" className="mt-5 flex gap-2">
      <label htmlFor="bundle-newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="bundle-newsletter"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-primary-400 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe to the newsletter"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gradient-to-r from-brand-start to-brand-end text-white transition-opacity hover:opacity-90"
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
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
          <path d="m21.854 2.147-10.94 10.939" />
        </svg>
      </button>
    </form>
  )
}
