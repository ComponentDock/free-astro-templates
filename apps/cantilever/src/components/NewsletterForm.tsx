import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

/**
 * NewsletterForm — a React island: the footer's controlled email field.
 * Submit is prevented (demo only, no backend) and the input clears.
 */
export default function NewsletterForm() {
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
        placeholder="Enter email address"
        className="w-full rounded-l border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
      />
      <Button
        type="submit"
        aria-label="Subscribe to newsletter"
        className="rounded-l-none rounded-r bg-brand px-5 text-white transition-colors hover:bg-brand-dark"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          {/* lucide Send */}
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
          <path d="m21.854 2.147-10.94 10.939"></path>
        </svg>
      </Button>
    </form>
  )
}
