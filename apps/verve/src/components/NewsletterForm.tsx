import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter subscribe island — the email input must clear on submit without
 * navigating away, which is behaviour static markup cannot provide. The
 * column heading and copy live in the static `Footer.astro`.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="w-full min-w-0 rounded-full border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-primary-300 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-primary-300 px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-primary-400"
      >
        Subscribe
      </button>
    </form>
  )
}
