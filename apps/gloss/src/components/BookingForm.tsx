import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

const services = ['Beauty', 'Wedding makeup', 'Event makeup', 'Creative Makeup'] as const

/**
 * BookingForm — the "Get a quote" form card of the CTA band (island,
 * `client:load`): the four-input booking form (name / phone / email /
 * service select + message textarea) with the shared ui Button submit; a
 * submit swaps the form for the `role="status"` thank-you line — exactly the
 * reference's behaviour. The left eyebrow/heading/blurb column stays static
 * in `Cta.astro`. Typed `SubmitEvent<HTMLFormElement>` — the legacy handler
 * type is deprecated in React 19.
 */
export function BookingForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Booking form"
      className="rounded-2xl bg-white/5 p-8 backdrop-blur"
    >
      <h3 className="text-center font-display text-2xl text-white">Get a quote</h3>
      {submitted ? (
        <p
          role="status"
          className="mt-6 rounded-xl bg-brand/20 px-4 py-3 text-sm font-medium text-white"
        >
          Thank you! Your booking request has been received — we'll be in touch shortly.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cta-name" className="sr-only">
              Name
            </label>
            <input
              id="cta-name"
              name="name"
              type="text"
              required
              placeholder="Name"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="cta-phone" className="sr-only">
              Number phone
            </label>
            <input
              id="cta-phone"
              name="phone"
              type="tel"
              required
              placeholder="Number phone"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="cta-email" className="sr-only">
              Email
            </label>
            <input
              id="cta-email"
              name="email"
              type="email"
              required
              placeholder="Email"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="cta-service" className="sr-only">
              Choose services
            </label>
            <select
              id="cta-service"
              name="service"
              required
              defaultValue=""
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white focus:border-brand focus:outline-none"
            >
              <option value="" disabled className="bg-maroon">
                Choose services
              </option>
              {services.map((service) => (
                <option key={service} value={service} className="bg-maroon">
                  {service}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cta-message" className="sr-only">
              Your message
            </label>
            <textarea
              id="cta-message"
              name="message"
              rows={3}
              placeholder="Your message"
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full uppercase tracking-widest"
            >
              Book services
            </Button>
          </div>
        </div>
      )}
    </form>
  )
}

export default BookingForm
