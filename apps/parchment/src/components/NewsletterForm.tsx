import { useState, type SubmitEvent } from 'react'
import { Mail } from 'lucide-react'
import {
  newsletterEmailLabel,
  newsletterEmailPlaceholder,
  newsletterSendLabel,
  newsletterSuccess,
} from '../data'

/**
 * Newsletter subscribe island — the input must swap to a success message on
 * submit without navigating away, which is behaviour static markup cannot
 * provide. The column heading and blurb live in the static `Footer.astro`.
 */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="text-base text-white">
        {newsletterSuccess}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Mail
        className="absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-white/50"
        aria-hidden="true"
      />
      <input
        type="email"
        required
        aria-label={newsletterEmailLabel}
        placeholder={newsletterEmailPlaceholder}
        className="h-[5.4rem] w-full rounded-[3px] border-none bg-black/25 pr-32 pl-14 font-body text-base text-white outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
      />
      <button
        type="submit"
        className="absolute top-0 right-0 h-[5.4rem] rounded-[3px] bg-black px-6 text-white transition-colors hover:bg-black/80"
      >
        {newsletterSendLabel}
      </button>
    </form>
  )
}
