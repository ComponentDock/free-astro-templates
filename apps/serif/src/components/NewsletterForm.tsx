import { useState, type SyntheticEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  emailPlaceholder,
  footerEmailPlaceholder,
  footerSubscribeLabel,
  subscribeLabel,
  subscribeSuccess,
} from '../data'

/** Newsletter form (React island — it owns the subscribed state; the widget
    shell around it is static `.astro`). Two mounts ship: the sidebar widget
    (`variant="sidebar"`) and the footer column (`variant="footer"`); the
    reference only preventDefaults and flips to the success line. */
export default function NewsletterForm({ variant }: { variant: 'sidebar' | 'footer' }) {
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p
        className={
          variant === 'sidebar'
            ? 'text-center font-semibold text-brand'
            : 'mt-4 font-semibold text-brand'
        }
      >
        {subscribeSuccess}
      </p>
    )
  }

  if (variant === 'sidebar') {
    return (
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <label htmlFor="serif-newsletter-email" className="sr-only">
          {emailPlaceholder}
        </label>
        <input
          id="serif-newsletter-email"
          type="email"
          required
          placeholder={emailPlaceholder}
          className="h-[50px] w-full rounded-none border border-[rgba(112,111,135,0.2)] bg-white px-4 text-sm text-ink outline-none placeholder:text-meta-light focus:border-brand"
        />
        <button
          type="submit"
          className="bg-coal px-5 py-3 text-[13px] font-medium uppercase text-brand transition-colors hover:bg-brand hover:text-ink-deep"
        >
          {subscribeLabel}
        </button>
      </form>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 flex">
      <label htmlFor="serif-footer-email" className="sr-only">
        {footerEmailPlaceholder}
      </label>
      <input
        id="serif-footer-email"
        type="email"
        required
        placeholder={footerEmailPlaceholder}
        className="w-[80%] rounded-none bg-footer-input px-5 py-2.5 text-sm text-tag outline-none placeholder:text-[#555555] focus:border focus:border-brand"
      />
      <button
        type="submit"
        aria-label={footerSubscribeLabel}
        className="flex items-center justify-center bg-brand px-3 py-2.5 text-[#222222] transition-colors hover:bg-white"
      >
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  )
}
