import { useState } from 'react'

/**
 * TrustForm — the second React island: the controlled subscribe input that
 * clears on submit (behaviour static markup cannot provide). The Trust
 * band's heading and blurb stay static `.astro` around it, matching the
 * React reference's form markup.
 */
export default function TrustForm() {
  const [email, setEmail] = useState('')

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setEmail('')
      }}
      className="mx-auto mt-10 flex max-w-xl flex-col gap-4 sm:flex-row"
    >
      <label htmlFor="subscribe-email" className="sr-only">
        Email address
      </label>
      <input
        id="subscribe-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Your email address"
        className="w-full min-w-0 flex-1 rounded-full border-0 bg-white px-6 py-3.5 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-white/30"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-mint-400 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-mint-500"
      >
        Subscribe Now
      </button>
    </form>
  )
}
