import { useState, type SubmitEvent } from 'react'
import { subscribeConfirmation, subscribeLabel, subscribePlaceholder, subscribeText } from '../data'

/**
 * Subscribe island (`client:load`, mounted inside the static footer's
 * subscribe column) — submitting prevents navigation and appends a
 * `role="status"` confirmation UNDER the still-mounted form (the
 * reference's behaviour; the input's native `required`/`type="email"`
 * gate keeps browser validation).
 */
export default function Subscribe() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <>
      <p className="mt-4 text-sm leading-relaxed text-footer-text">{subscribeText}</p>
      <form className="mt-4 flex" onSubmit={handleSubscribe}>
        <label htmlFor="trailhead-subscribe-email" className="sr-only">
          {subscribePlaceholder}
        </label>
        <input
          id="trailhead-subscribe-email"
          type="email"
          required
          placeholder={subscribePlaceholder}
          className="min-w-0 flex-1 border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-primary"
        />
        <button
          type="submit"
          className="bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-700"
        >
          {subscribeLabel}
        </button>
      </form>
      {subscribed ? (
        <p role="status" className="mt-3 text-sm font-medium text-primary">
          {subscribeConfirmation}
        </p>
      ) : null}
    </>
  )
}
