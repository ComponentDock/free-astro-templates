import { useEffect, useState, type SubmitEvent } from 'react'
import { Glyph } from './Glyph'
import { BOOK_EVENT } from './events'
import { xPaths } from './glyphs'

const services = ['Select Service', 'Service 1', 'Service 2', 'Service 3', 'Service 4'] as const

/**
 * AppointmentPanel island (`client:load`): subscribes to the `lustre:book`
 * window event the Navbar island publishes, renders nothing while closed
 * (the static export ships no dialog), and owns the right-side sheet: the
 * five-field form, the submit → `role="status"` confirmation swap, the X
 * close control and the backdrop click. Reopening invalidates the previous
 * submission — the confirmation resets on every open (the reference's
 * render-adjust quirk, kept).
 */
export function AppointmentPanel() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    function handleBook() {
      setSubmitted(false)
      setOpen(true)
    }
    window.addEventListener(BOOK_EVENT, handleBook)
    return () => window.removeEventListener(BOOK_EVENT, handleBook)
  }, [])

  const close = () => setOpen(false)

  if (!open) {
    return null
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const inputClasses =
    'w-full border-b border-gray-300 bg-transparent px-1 py-2 text-sm text-ink focus:border-gold-500 focus:outline-none dark:border-gray-700 dark:text-white'
  const legendClasses = 'mb-1 block text-xs font-semibold uppercase tracking-wider text-smoke'

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={close}
        aria-hidden="true"
        data-testid="appointment-backdrop"
      ></div>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Book an appointment"
        className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white p-8 shadow-2xl dark:bg-gray-900"
      >
        <div className="flex items-start justify-between">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
            Book an Appointment
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close appointment panel"
            className="flex h-9 w-9 items-center justify-center rounded text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800"
          >
            <Glyph paths={xPaths} className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <p className="mt-8 text-smoke" role="status">
            Thank you! Your appointment request has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className={legendClasses}>Full Name</span>
              <input type="text" required className={inputClasses} />
            </label>
            <label className="block">
              <span className={legendClasses}>Email Address</span>
              <input type="email" required className={inputClasses} />
            </label>
            <label className="block">
              <span className={legendClasses}>Phone Number</span>
              <input type="tel" required className={inputClasses} />
            </label>
            <label className="block">
              <span className={legendClasses}>Desired Date</span>
              <input type="date" required className={inputClasses} />
            </label>
            <label className="block">
              <span className={legendClasses}>Select Service</span>
              <select required defaultValue="" className={inputClasses}>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="w-full bg-gold-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-ink-soft transition-colors hover:bg-gold-400"
            >
              Send Request
            </button>
          </form>
        )}
      </aside>
    </div>
  )
}

export default AppointmentPanel
