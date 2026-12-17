import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
const mailRects = [{ x: 2, y: 4, width: 20, height: 16, rx: 2 }]

/**
 * Newsletter — `#join` island: the subscribe form with its
 * `submitted` confirmation state (the reference keeps the form when the
 * email is empty). lucide Mail geometry inlined as SVG.
 */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="join" className="scroll-mt-20 bg-primary-50 py-20 dark:bg-gray-900 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white">
          <Glyph paths={mailPaths} rects={mailRects} className="h-6 w-6" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          Join the Club
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Get exclusive offers, brewing tips, and first access to new roasts. Plus, 10% off your
          first order.
        </p>

        {submitted ? (
          <p
            role="status"
            className="mx-auto mt-8 max-w-xl rounded-2xl border border-primary-200 bg-white p-6 font-medium text-primary-800 dark:border-gray-700 dark:bg-gray-950 dark:text-primary-200"
          >
            You're on the list! First-time 10% off code is on its way.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            aria-label="Newsletter signup"
            className="mx-auto mt-8 flex max-w-xl flex-col gap-4 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="h-12 flex-1 rounded-full border border-primary-200 bg-white px-5 text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/40 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
            <Button type="submit" className="rounded-full px-8">
              Subscribe
            </Button>
          </form>
        )}

        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Join 5,000+ coffee lovers. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}

export default Newsletter
