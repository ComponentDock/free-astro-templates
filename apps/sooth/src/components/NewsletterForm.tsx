import { useState, type SubmitEvent } from 'react'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p className="mt-4 rounded-full bg-primary-600/20 px-4 py-2.5 text-sm font-medium text-primary-300">
        Thank you for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Your email"
        className="h-11 w-full min-w-0 rounded-full border border-gray-700 bg-gray-800 px-5 text-sm text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-primary-600 px-5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
      >
        Subscribe
      </button>
    </form>
  )
}

export default NewsletterForm
