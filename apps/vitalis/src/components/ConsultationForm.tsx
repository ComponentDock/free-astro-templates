import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { calendarPaths, calendarRects } from './glyphs'

const services = [
  'Body procedures',
  'Facial Procedures',
  'Breast procedures',
  'Skin care & Beauty',
] as const

/**
 * ConsultationForm — the consultation band's appointment form (island):
 * Name / Phone / Email / Service (select with the Calendar glyph) with the
 * reference's native `required` fields and a plain submit → the
 * `role="status"` "Thank you!" confirmation replacing the form. The
 * band shell (kicker, copy, inert play button, white card) is static
 * `.astro`.
 */
export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div role="status" className="py-10 text-center">
        <p className="text-2xl font-bold text-brand">Thank you!</p>
        <p className="mt-3 text-sm text-mist dark:text-gray-400">
          Your appointment request has been received. We will contact you shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Appointment form">
      <h3 className="text-xl font-bold text-ink dark:text-white">Book an Appointment</h3>
      <div>
        <label
          htmlFor="consult-name"
          className="mb-1 block text-sm font-medium text-ink dark:text-gray-300"
        >
          Name
        </label>
        <input
          id="consult-name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="w-full rounded border border-gray-300 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>
      <div>
        <label
          htmlFor="consult-phone"
          className="mb-1 block text-sm font-medium text-ink dark:text-gray-300"
        >
          Phone
        </label>
        <input
          id="consult-phone"
          name="phone"
          type="tel"
          required
          placeholder="Your phone number"
          className="w-full rounded border border-gray-300 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>
      <div>
        <label
          htmlFor="consult-email"
          className="mb-1 block text-sm font-medium text-ink dark:text-gray-300"
        >
          Email
        </label>
        <input
          id="consult-email"
          name="email"
          type="email"
          required
          placeholder="Your email"
          className="w-full rounded border border-gray-300 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>
      <div>
        <label
          htmlFor="consult-service"
          className="mb-1 block text-sm font-medium text-ink dark:text-gray-300"
        >
          Service
        </label>
        <div className="relative">
          <select
            id="consult-service"
            name="service"
            required
            defaultValue=""
            className="w-full appearance-none rounded border border-gray-300 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          <Glyph
            paths={calendarPaths}
            rects={calendarRects}
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
          />
        </div>
      </div>
      <Button
        type="submit"
        className="w-full rounded bg-brand py-3.5 text-sm font-semibold uppercase tracking-[0.2em] hover:bg-brand-dark"
      >
        Book appointment
      </Button>
    </form>
  )
}

export default ConsultationForm
