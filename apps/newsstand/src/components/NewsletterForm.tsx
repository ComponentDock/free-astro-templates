import { useState, type SubmitEvent } from 'react'
import { Send } from 'lucide-react'
import { newsletterLabel, newsletterPlaceholder, newsletterThanks, subscribeLabel } from '../data'

/* Footer newsletter (reference `.footer-newsletter`): 48px square orange
   paper-plane submit + email input; on a valid submit the form is replaced
   by a status confirmation. Second `client:load` island, mounted from
   Footer.astro. */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (event.currentTarget.checkValidity()) setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="text-sm font-semibold text-cat-1">
        {newsletterThanks}
      </p>
    )
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="newsletter-email" className="mb-2 block text-sm font-semibold text-ink">
        {newsletterLabel}
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder={newsletterPlaceholder}
          className="h-12 min-w-0 flex-1 rounded-lg border-2 border-line bg-white px-4 font-sans font-light text-ink outline-none placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
        <button
          type="submit"
          aria-label={subscribeLabel}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand text-white transition-colors hover:bg-brand-dark"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
