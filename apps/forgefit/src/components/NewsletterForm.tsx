import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter signup — the footer's React island (the surrounding footer is
 * static `.astro` markup). The submit swaps the form for the subscribed
 * confirmation, exactly like the reference: the input carries `required`, so
 * an empty submit never reaches the handler.
 */
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="mt-4 rounded-xl bg-primary-600/20 px-4 py-3 text-sm font-semibold text-primary-400">
        Thanks for subscribing — see you in the gym!
      </p>
    )
  }

  return (
    <form className="mt-4" onSubmit={handleSubscribe}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="you@example.com"
        className="w-full rounded-full border border-gray-800 bg-gray-900 px-5 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none"
      />
      <button
        type="submit"
        className="mt-3 w-full rounded-full bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700"
      >
        Subscribe
      </button>
    </form>
  )
}

export default NewsletterForm
