import { useState, type SubmitEvent } from 'react'
import { Glyph } from './Glyph'

/**
 * Contact — the whole `#contact` band as an island: four contact cards
 * (Phone / Email / Headquarters / Business Hours), then the "Send us a
 * message" card whose form blocks on per-field `role="alert"` errors and,
 * once valid, swaps to a `role="status"` confirmation naming the visitor.
 * The reference's `FormEvent` handler is typed `SubmitEvent` (the React
 * types version deprecates `FormEvent` — archon/appmint pattern).
 */
const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]
const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }]
const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }]
const clockPaths = ['M12 6v6l4 2']
const clockCircles = [{ cx: '12', cy: '12', r: '10' }]

const contactCards = [
  {
    label: 'Phone',
    value: '1-800-SWIFT-GO',
    sub: 'Mon–Sun, 24 hours',
    paths: phonePaths,
    circles: [],
    rects: [],
  },
  {
    label: 'Email',
    value: 'hello@freightly.com',
    sub: 'Replies within 2 hours',
    paths: mailPaths,
    circles: [],
    rects: mailRects,
  },
  {
    label: 'Headquarters',
    value: '1250 Logistics Way, Suite 500',
    sub: 'Chicago, IL 60601',
    paths: mapPinPaths,
    circles: mapPinCircles,
    rects: [],
  },
  {
    label: 'Business Hours',
    value: 'Monday–Friday',
    sub: '8:00 AM – 6:00 PM CT',
    paths: clockPaths,
    circles: clockCircles,
    rects: [],
  },
] as const

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClasses =
  'mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!name.trim()) nextErrors.name = 'Please enter your name.'
    if (!emailPattern.test(email)) nextErrors.email = 'Please enter a valid email address.'
    if (!message.trim()) nextErrors.message = 'Please enter a message.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSent(true)
  }

  return (
    <section id="contact" className="bg-gray-50 py-20 lg:py-28 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">
          Contact Us
        </p>
        <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
          Let&apos;s Discuss Your Shipping Needs
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-300">
          Our team is ready to build the right shipping solution for your business.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-800 dark:bg-gray-950"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-400">
                <Glyph
                  paths={card.paths}
                  circles={card.circles}
                  rects={card.rects}
                  className="h-6 w-6"
                />
              </span>
              <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">{card.label}</h3>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{card.value}</p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{card.sub}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10 dark:border-gray-800 dark:bg-gray-950">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Send us a message</h3>
          {sent ? (
            <div
              role="status"
              className="mt-6 rounded-xl bg-gray-50 px-6 py-8 text-center dark:bg-gray-900"
            >
              <p className="font-semibold text-gray-900 dark:text-white">Message sent!</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Thank you, {name}. A logistics specialist will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-semibold text-gray-900 dark:text-white"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={inputClasses}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold text-gray-900 dark:text-white"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={inputClasses}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold text-gray-900 dark:text-white"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell us about your shipment"
                  className={inputClasses}
                />
                {errors.message && (
                  <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-500/25 transition-colors hover:bg-primary-700 sm:w-auto"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
