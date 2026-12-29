import { useState, type SubmitEvent } from 'react'
import { Send } from 'lucide-react'
import {
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
  newsletterText,
} from '../data'

/**
 * Newsletter island (`client:load`, mounted inside the static sidebar)
 * — submitting prevents navigation and replaces the form with a
 * `role="status"` confirmation (the reference's behaviour; the input's
 * native `required`/`type="email"` gate keeps browser validation).
 */
export default function Newsletter() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="text-sm text-primary">
        {newsletterSuccess}
      </p>
    )
  }

  return (
    <>
      <p className="text-sm leading-relaxed">{newsletterText}</p>
      <form onSubmit={handleSubscribe} className="mt-4 flex">
        <input
          type="email"
          required
          placeholder={newsletterPlaceholder}
          aria-label={newsletterPlaceholder}
          className="h-[50px] w-full flex-1 bg-soft px-4 text-sm text-ink outline-none placeholder:text-meta"
        />
        <button
          type="submit"
          aria-label={newsletterSubmitLabel}
          className="flex h-[50px] w-[50px] shrink-0 items-center justify-center bg-primary text-white transition-colors hover:bg-ink"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </form>
    </>
  )
}
