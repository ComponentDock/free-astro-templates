import { type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

/**
 * ContactForm island — the message form only (the surrounding contact
 * section is static `.astro`). Uncontrolled fields; the submit handler
 * prevents the default so the demo never navigates (no backend), matching
 * the React reference.
 */
export default function ContactForm() {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
      <div>
        <label
          htmlFor="contact-first"
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          First name
        </label>
        <input
          id="contact-first"
          type="text"
          required
          className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
        />
      </div>
      <div>
        <label
          htmlFor="contact-last"
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Last name
        </label>
        <input
          id="contact-last"
          type="text"
          required
          className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
        />
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Email address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
        />
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
        />
      </div>
      <Button type="submit" className="rounded-full px-8 sm:col-span-2">
        Send Message
      </Button>
    </form>
  )
}
