import { useState, type SubmitEvent } from 'react'
import { newsletterConfirmation, newsletterPlaceholder } from '../data'

/**
 * NewsletterForm island — the dark subscribe box's form. Submitting
 * prevents the page reload and swaps the form for a `role="status"`
 * confirmation (behaviour), so it ships as a client:load island; the
 * surrounding dark box and heading are static `.astro` markup.
 */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-4 text-sm text-white/80">
        {newsletterConfirmation}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder={newsletterPlaceholder}
        className="my-4 w-full bg-white px-5 py-[10px] text-sm text-ink outline-none"
      />
      <button
        type="submit"
        className="w-full rounded-[1px] border border-brand px-[30px] py-[10px] text-[0.85rem] uppercase tracking-[2px] text-brand transition-colors hover:bg-brand hover:text-white"
      >
        SUBSCRIBE
      </button>
    </form>
  )
}

export default NewsletterForm
