import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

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
    <form onSubmit={handleSubmit} className="mt-6 flex max-w-xs gap-2">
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
        className="w-full rounded-full border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
      />
      <Button
        type="submit"
        className="shrink-0 rounded-full bg-brand px-5 font-sans text-sm font-bold uppercase text-ink hover:bg-brand-dark hover:text-white"
      >
        Subscribe
      </Button>
    </form>
  )
}
