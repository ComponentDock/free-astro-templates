import { useState } from 'react'

/**
 * NewsletterForm — the footer's only React island (the controlled input);
 * the rest of the footer is static `.astro` markup. Submitting prevents the
 * default navigation, so the typed email stays in place (no backend).
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  return (
    <form
      aria-label="Newsletter signup"
      onSubmit={(event) => event.preventDefault()}
      className="mt-6 flex flex-col gap-3 sm:flex-row"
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
        className="w-full rounded-full border border-gray-700 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-primary-400 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
      >
        Subscribe
      </button>
    </form>
  )
}
