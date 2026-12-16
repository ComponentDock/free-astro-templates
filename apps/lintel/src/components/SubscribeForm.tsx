import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

// Shared ui Button (primary + md) merged with the reference's footer
// overrides — resolved with the real tailwind-merge, exactly as React's
// cn() renders it.
const buttonClass =
  'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 rounded-none bg-brand px-5 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-brand-dark'

/**
 * SubscribeForm — a React island: the footer's controlled newsletter
 * input; submitting is prevented and the field is cleared (the
 * behaviour static markup cannot provide). The footer columns and
 * credit stay static `.astro` around it.
 */
export default function SubscribeForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 flex">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter Email"
        className="w-full rounded-none border border-slate/30 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-slate/60 focus:border-brand focus:outline-none dark:text-white"
      />
      <Button type="submit" className={buttonClass}>
        Subscribe
      </Button>
    </form>
  )
}
