import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter signup demo — the footer's card heading and copy are static
 * `.astro` markup; this island owns the controlled input and clears it on
 * submit (HTML5 `required`, no navigation).
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="h-12 min-w-0 flex-1 rounded-full border border-gray-200 bg-paper px-5 text-sm text-gray-900 focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-700 dark:text-white"
      />
      <button
        type="submit"
        className="h-12 rounded-full bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
      >
        Free Trial
      </button>
    </form>
  )
}
