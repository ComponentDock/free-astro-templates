import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

// Shared ui Button (primary + md) merged with the reference's footer
// overrides — resolved with the real tailwind-merge, exactly as React's
// cn() renders it.
const buttonClass =
  'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 shrink-0 rounded-[5px] bg-brand px-5 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark'

/**
 * NewsletterForm — a React island: the footer's controlled newsletter
 * input; submitting is prevented and the field is cleared (the behaviour
 * static markup cannot provide). The footer heading and credit stay
 * static `.astro` around it.
 */
export default function NewsletterForm() {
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
        className="w-full rounded-[5px] border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
      />
      <Button type="submit" className={buttonClass}>
        Subscribe
      </Button>
    </form>
  )
}
