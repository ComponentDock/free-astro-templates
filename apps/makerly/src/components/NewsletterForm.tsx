import { useState } from 'react'

/**
 * Newsletter form — the footer's React island: a controlled email field
 * whose submit must not navigate or reload the page, matching the React
 * reference. The footer shell around it (headings, blurb, nav links,
 * socials, legal bar) is static `.astro` markup.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  return (
    <form
      aria-label="Newsletter signup"
      onSubmit={(event) => event.preventDefault()}
      className="mt-6 flex"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email Address"
        className="w-full rounded-none border border-gray-600 bg-transparent px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-400 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 bg-gradient-to-r from-primary-500 to-primary-300 px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        Subscribe
      </button>
    </form>
  )
}
