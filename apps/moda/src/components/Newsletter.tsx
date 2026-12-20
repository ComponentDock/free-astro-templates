import { useState, type SubmitEvent } from 'react'
import { Glyph } from './Glyph'
import { Reveal } from './Reveal'

/* lucide geometry, extracted from the reference's icon modules */
const giftPaths = [
  'M12 7v14',
  'M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8',
  'M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5',
]
const giftRects = [{ x: '3', y: '7', width: '18', height: '4', rx: '1' }]
const sparklesPaths = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
]
const sparklesCircles = [{ cx: '4', cy: '20', r: '2' }]
const rotateCcwPaths = ['M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5']
const palettePaths = [
  'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z',
]
const paletteCircles = [
  { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
  { cx: '17.5', cy: '10.5', r: '.5', fill: 'currentColor' },
  { cx: '6.5', cy: '12.5', r: '.5', fill: 'currentColor' },
  { cx: '8.5', cy: '7.5', r: '.5', fill: 'currentColor' },
]

const features = [
  { label: 'Exclusive Offers', paths: giftPaths, rects: giftRects },
  { label: 'New Arrivals First', paths: sparklesPaths, circles: sparklesCircles },
  { label: 'Free Returns', paths: rotateCcwPaths },
  { label: 'Style Tips', paths: palettePaths, circles: paletteCircles },
] as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    setSubscribed(true)
  }

  return (
    <section className="relative overflow-hidden bg-gray-900 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get 20% Off Your First Order
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Sign up for our newsletter and receive exclusive offers, early access to new
            collections, and style inspiration.
          </p>
          {subscribed ? (
            <p
              role="status"
              className="mx-auto mt-8 max-w-md rounded-lg bg-primary-600/20 px-6 py-4 font-medium text-primary-200"
            >
              You&apos;re on the list! Check your inbox for 20% off.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className="h-12 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
              />
              <button
                type="submit"
                className="h-12 rounded-lg bg-primary-600 px-8 font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Subscribe
              </button>
            </form>
          )}
          {error && (
            <p id="newsletter-error" role="alert" className="mt-3 text-sm text-red-400">
              {error}
            </p>
          )}
          <p className="mt-6 text-xs text-gray-500">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
          <div className="mt-12 grid gap-6 border-t border-gray-800 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.label} className="flex flex-col items-center gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-600/20 text-primary-300">
                  <Glyph
                    paths={feature.paths}
                    circles={'circles' in feature ? feature.circles : undefined}
                    rects={'rects' in feature ? feature.rects : undefined}
                    className="h-5 w-5"
                  />
                </span>
                <span className="text-sm font-semibold text-gray-200">{feature.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Newsletter
