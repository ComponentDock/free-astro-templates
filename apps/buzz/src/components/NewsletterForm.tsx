import { useState } from 'react'

/**
 * NewsletterForm — the footer's Newsletter column (island). The reference
 * wires `onSubmit` to `preventDefault()` + `setSubscribed(true)` and swaps
 * the form for the `role="status"` thank-you line; the input keeps the
 * reference's `required` attribute (native — no custom validation).
 */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  if (subscribed) {
    return (
      <p role="status" className="mt-5 text-sm text-brand-light">
        Thank you for subscribing!
      </p>
    )
  }

  return (
    <form
      className="mt-5 flex"
      onSubmit={(event) => {
        event.preventDefault()
        setSubscribed(true)
      }}
    >
      <input
        type="email"
        required
        placeholder="Enter email address"
        aria-label="Enter email address"
        className="h-10 w-full flex-1 rounded-l border border-gray-700 bg-gray-900 px-4 text-sm text-white outline-none transition-colors focus:border-brand-light"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="h-10 shrink-0 rounded-r bg-brand px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Send
      </button>
    </form>
  )
}

export default NewsletterForm
