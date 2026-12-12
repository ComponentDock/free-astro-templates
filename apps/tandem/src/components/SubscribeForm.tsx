import { useState, type SubmitEvent } from 'react'

/**
 * Subscribe island — the email input must clear on submit without navigating
 * away, which is behaviour static markup cannot provide. The column heading
 * and social links live in the static `Footer.astro`.
 */
export default function SubscribeForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <label htmlFor="subscribe-email" className="sr-only">
        Subscribe email
      </label>
      <div className="flex gap-3">
        <input
          id="subscribe-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          className="h-11 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-gray-400 focus:border-primary-400 focus:outline-none"
        />
        <button
          type="submit"
          className="h-11 rounded-full bg-primary-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Subscribe
        </button>
      </div>
    </form>
  )
}
