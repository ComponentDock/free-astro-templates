import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

const subjects = ['Beauty Massage', 'Facial Massage', 'Skin Care', 'Makeup', 'Others'] as const

/**
 * Appointment — the whole "Make An Appointment" band's form card (island,
 * `client:load`): the four-field booking form (name / email / subject select
 * / message) with the shared ui Button submit; a submit swaps the form for
 * the `role="status"` thank-you line — exactly the reference's behaviour.
 * Typed `SubmitEvent<HTMLFormElement>` — the legacy handler type is
 * deprecated in React 19. The left heading/blurb column stays static.
 */
export function Appointment() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Appointment form"
      className="rounded-2xl bg-white p-8 shadow-sm dark:bg-gray-900"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="sr-only">
            Your Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your Full Name"
            className="w-full rounded-lg border border-ink/10 bg-brand-soft px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none dark:border-white/10 dark:bg-gray-950 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Email Address"
            className="w-full rounded-lg border border-ink/10 bg-brand-soft px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none dark:border-white/10 dark:bg-gray-950 dark:text-white"
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="subject" className="sr-only">
          Select Subject
        </label>
        <select
          id="subject"
          name="subject"
          className="w-full rounded-lg border border-ink/10 bg-brand-soft px-4 py-3 text-sm text-ink focus:border-brand focus:outline-none dark:border-white/10 dark:bg-gray-950 dark:text-white"
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Message"
          className="w-full resize-none rounded-lg border border-ink/10 bg-brand-soft px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none dark:border-white/10 dark:bg-gray-950 dark:text-white"
        />
      </div>
      <div className="mt-6">
        {submitted ? (
          <p role="status" className="text-sm font-medium text-brand">
            Thank you! Your appointment request has been sent.
          </p>
        ) : (
          <Button type="submit" variant="primary" className="w-full rounded-full">
            Send Message
          </Button>
        )}
      </div>
    </form>
  )
}

export default Appointment
