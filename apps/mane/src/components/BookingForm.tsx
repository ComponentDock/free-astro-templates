import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { calendarPaths, calendarRects, circleCheckPaths } from './glyphs'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

interface FormErrors {
  name?: string
  email?: string
  phone?: string
}

const inputClasses =
  'mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white'

/**
 * BookingForm — the appointment card's form (island) inside the static
 * `#booking` shell. The reference validates on submit: empty name / malformed
 * email / empty phone produce per-field `role="alert"` errors (form stays,
 * `aria-invalid` set), a valid request swaps the form for the `role="status"`
 * confirmation thanking the visitor by name. `noValidate` — no native
 * constraint validation. The static shell around it (heading, blurb, the
 * "Call Us" row) ships as `.astro` markup — no behaviour there.
 */
export function BookingForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    if (!name.trim()) {
      nextErrors.name = 'Name is required.'
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'A valid email address is required.'
    }
    if (!phone.trim()) {
      nextErrors.phone = 'A phone number is required.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-12 text-center" role="status">
        <Glyph paths={circleCheckPaths} className="h-12 w-12 text-green-600" />
        <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
          Appointment requested!
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Thanks, {name}! Our team will call you back shortly to confirm your visit.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Name
          </label>
          <input
            id="booking-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Smith"
            aria-invalid={Boolean(errors.name)}
            className={inputClasses}
          />
          {errors.name ? (
            <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="booking-email"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Email
          </label>
          <input
            id="booking-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="jane@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClasses}
          />
          {errors.email ? (
            <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="booking-phone"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Phone
          </label>
          <input
            id="booking-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="(555) 123-4567"
            aria-invalid={Boolean(errors.phone)}
            className={inputClasses}
          />
          {errors.phone ? (
            <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-8 w-full rounded-full bg-primary-600 hover:bg-primary-700"
      >
        <Glyph paths={calendarPaths} rects={calendarRects} className="h-4 w-4" />
        Book Appointment
      </Button>
    </form>
  )
}

export default BookingForm
