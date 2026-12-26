import { useState, type SubmitEvent } from 'react'

/** Subscribe — the footer's newsletter form (island, `client:visible`):
 *  a required email field labelled "Email" and a black "Send" button; a
 *  valid submit swaps the form for a confirmation line. */
export function Subscribe() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="text-sm text-brand">
        Thanks for subscribing — new arrivals are on their way.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubscribe} className="flex gap-2">
      <label htmlFor="drapely-email" className="sr-only">
        Email
      </label>
      <input
        id="drapely-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        className="h-11 w-full border border-line px-3 text-sm text-ink focus:border-brand focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 shrink-0 bg-black px-6 text-[13px] tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#333333]"
      >
        Send
      </button>
    </form>
  )
}

export default Subscribe
