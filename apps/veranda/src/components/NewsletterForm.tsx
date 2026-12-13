import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter form: submit is prevented and the confirmation is rendered
 * inline — a real submit would reload a static page, so the behaviour has to
 * live in an island. The field keeps its native `type="email" required`
 * validation; the footer shell around it is static `.astro` markup.
 */
export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <>
      <form className="mt-4 flex gap-2" onSubmit={onSubmit}>
        <label htmlFor="veranda-newsletter" className="sr-only">
          Email address
        </label>
        <input
          id="veranda-newsletter"
          type="email"
          required
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder:text-gray-500"
        />
        <button type="submit" className="btn btn-primary">
          Subscribe
        </button>
      </form>
      {subscribed ? (
        <p role="status" className="mt-3 text-sm text-primary-300">
          Thanks — check your inbox to confirm.
        </p>
      ) : null}
    </>
  )
}
