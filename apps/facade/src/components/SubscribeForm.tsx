import { useState, type SubmitEvent } from 'react'

/**
 * SubscribeForm — a React island: the footer's controlled newsletter
 * input; submitting is prevented and the field is cleared (the
 * behaviour static markup cannot provide). The footer columns stay
 * static `.astro` around it.
 */
export default function SubscribeForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your Email Address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full rounded-none border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-none bg-brand px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark"
      >
        Subscribe
      </button>
    </form>
  )
}
