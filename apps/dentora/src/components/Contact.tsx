import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const services = [
  'General Checkup',
  'Teeth Cleaning',
  'Cosmetic Consultation',
  'Dental Implants',
  'Orthodontics',
  'Teeth Whitening',
  'Emergency Care',
  'Other',
]

const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
const mapPinCircles = [{ cx: 12, cy: 10, r: 3 }]
const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]
const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
const mailRects = [{ x: 2, y: 4, width: 20, height: 16, rx: 2 }]
const clockPaths = ['M12 6v6l4 2']
const clockCircles = [{ cx: 12, cy: 12, r: 10 }]
const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
]

interface ContactDetail {
  label: string
  value: string
  paths: readonly string[]
  circles?: readonly { cx: number; cy: number; r: number }[]
  rects?: readonly { x: number; y: number; width: number; height: number; rx?: number }[]
}

const contactDetails: ContactDetail[] = [
  {
    label: 'Visit Us',
    value: '789 Dental Way\nSan Francisco, CA 94102',
    paths: mapPinPaths,
    circles: mapPinCircles,
  },
  { label: 'Call Us', value: '(555) 234-5678', paths: phonePaths },
  { label: 'Email Us', value: 'hello@dentora.com', paths: mailPaths, rects: mailRects },
  {
    label: 'Office Hours',
    value: 'Monday - Friday: 8:00 AM - 6:00 PM\nSaturday: 9:00 AM - 2:00 PM\nSunday: Closed',
    paths: clockPaths,
    circles: clockCircles,
  },
]

/**
 * Contact — `#contact` island: the whole band — the "Schedule Your
 * Visit" heading block, the six-field `noValidate` booking form with
 * custom validation (four error alerts on an invalid submit, a
 * `role="status"` panel on a valid one) and the four Visit / Call /
 * Email / Office Hours detail cards. lucide geometries (MapPin / Phone /
 * Mail / Clock / Send) are inlined as SVG.
 */
export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!name.trim()) nextErrors.name = 'Please enter your full name.'
    if (!emailPattern.test(email)) nextErrors.email = 'Please enter a valid email address.'
    if (!service) nextErrors.service = 'Please select a service.'
    if (!message.trim()) nextErrors.message = 'Please tell us what you need.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSent(true)
  }

  return (
    <section id="contact" className="bg-gray-50 py-20 lg:py-28 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Schedule Your Visit
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Ready to take the first step toward a healthier smile? Book your appointment today.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {sent ? (
              <div
                role="status"
                className="rounded-2xl border border-primary-200 bg-primary-50 p-10 text-center dark:border-primary-800 dark:bg-primary-900/30"
              >
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  Appointment request received!
                </p>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  Thank you, {name}. We'll contact you within one business day to confirm your
                  visit.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-800"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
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
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    >
                      <option value="">Select a service</option>
                      {services.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
                        {errors.service}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>
                <Button type="submit" className="mt-8 w-full rounded-full py-3 sm:w-auto">
                  <Glyph paths={sendPaths} className="h-4 w-4" />
                  Request Appointment
                </Button>
              </form>
            )}
          </div>

          <div className="space-y-4">
            {contactDetails.map((detail) => (
              <div
                key={detail.label}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                    <Glyph
                      paths={detail.paths}
                      circles={detail.circles}
                      rects={detail.rects}
                      className="h-5 w-5"
                    />
                  </span>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{detail.label}</h3>
                </div>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
