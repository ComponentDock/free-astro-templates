import { useState, type SubmitEvent } from 'react'

/**
 * Newsletter subscribe island — the email input must clear on submit without
 * navigating away, which is behaviour static markup cannot provide. The card
 * heading and blurb live in the static `Contact.astro`.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 sm:flex-row">
      <label htmlFor="takeoff-newsletter" className="sr-only">
        Newsletter email
      </label>
      <input
        id="takeoff-newsletter"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="w-full flex-1 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/60 outline-none transition-colors focus:border-white"
      />
      <button
        type="submit"
        className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-night px-8 text-sm font-medium text-white transition-colors hover:bg-ink focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 focus-visible:outline-none"
      >
        Sign Up
      </button>
    </form>
  )
}
