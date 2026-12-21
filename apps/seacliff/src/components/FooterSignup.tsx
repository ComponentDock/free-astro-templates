import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

/* The footer's "Stay Updated" column interior — the only stateful part of
   the footer, so it is the island and the rest of the footer stays static
   `.astro`. The reference swaps the form for a `role="status"` thanks
   message on submit. */
export function FooterSignup() {
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-4 text-sm text-accent-400">
        Thanks for subscribing — see you at Seacliff!
      </p>
    )
  }

  return (
    <form className="mt-4" onSubmit={onSubmit}>
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        required
        placeholder="you@example.com"
        className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-accent-400 focus:outline-none"
      />
      <Button
        type="submit"
        className="mt-3 w-full bg-accent-500 shadow-lg shadow-accent-500/25 hover:bg-accent-600"
      >
        Subscribe
      </Button>
    </form>
  )
}

export default FooterSignup
