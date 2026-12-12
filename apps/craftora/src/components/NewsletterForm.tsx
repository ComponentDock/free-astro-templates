import type { SubmitEvent } from 'react'

/**
 * Newsletter signup — the footer's React island. The surrounding footer is
 * static `.astro` markup; this island owns the submit handler so pressing
 * Send never reloads the page (native `type="email" required` handles
 * validation), matching the React reference 1:1.
 */
export default function NewsletterForm() {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Newsletter subscription" className="mt-5 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Enter Email"
        className="h-11 w-full rounded-full border border-gray-600 bg-transparent px-5 text-sm text-white placeholder:text-gray-500 focus:border-primary-400 focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-primary-600 px-6 text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-primary-700"
      >
        Send
      </button>
    </form>
  )
}
