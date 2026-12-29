import { useState, type SubmitEvent } from 'react'
import { subscribeHeading, subscribePlaceholder, subscribeSuccess, subscribeText } from '../data'

/**
 * Subscribe island (`client:load`, mounted inside the static sidebar's
 * `#subscribe` section) — submitting prevents navigation and replaces
 * the form with a `role="status"` confirmation (the reference's
 * behaviour; the input's native `required`/`type="email"` gate keeps
 * browser validation).
 */
export default function Subscribe() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="mt-5 text-sm font-semibold text-primary">
        {subscribeSuccess}
      </p>
    )
  }

  return (
    <>
      <p className="mt-5 text-sm leading-relaxed">{subscribeText}</p>
      <form onSubmit={handleSubscribe} className="mt-4 flex">
        <input
          type="email"
          required
          placeholder={subscribePlaceholder}
          aria-label={subscribePlaceholder}
          className="h-[50px] w-full flex-1 border border-line bg-white px-4 text-sm text-ink outline-none placeholder:text-meta focus:border-primary"
        />
        <button
          type="submit"
          className="h-[50px] shrink-0 bg-primary px-6 text-[13px] font-extrabold uppercase tracking-[1px] text-white transition-colors hover:bg-ink"
        >
          {subscribeHeading}
        </button>
      </form>
    </>
  )
}
