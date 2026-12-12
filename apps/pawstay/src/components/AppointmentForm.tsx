import { useState, type SubmitEvent } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

/**
 * Consultation form island — controlled fields with client-side validation
 * and a success state that must not navigate (the design's demo form never
 * posts anywhere); static markup cannot validate or swap to a status
 * message, so this ships as a `client:load` island. The "Free Consultation"
 * heading lives in `Appointment.astro`.
 */
export default function AppointmentForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [petType, setPetType] = useState('Dog')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [booked, setBooked] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    if (!name.trim()) nextErrors.name = 'Please enter your name.'
    if (!emailPattern.test(email)) nextErrors.email = 'Please enter a valid email address.'
    if (!message.trim()) nextErrors.message = 'Please tell us a little about your pet.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setBooked(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  if (booked) {
    return (
      <p
        role="status"
        className="mt-10 rounded-lg bg-white px-6 py-5 text-center font-semibold text-brand"
      >
        Thanks! Your consultation request received — we will be in touch soon.
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-10 rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="appointment-name"
            className="mb-1 block text-sm font-bold text-night dark:text-white"
          >
            Your Name
          </label>
          <input
            id="appointment-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm text-night focus:border-brand focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs font-semibold text-red-500">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="appointment-email"
            className="mb-1 block text-sm font-bold text-night dark:text-white"
          >
            Email Address
          </label>
          <input
            id="appointment-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm text-night focus:border-brand focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs font-semibold text-red-500">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="appointment-pet"
            className="mb-1 block text-sm font-bold text-night dark:text-white"
          >
            Pet Type
          </label>
          <select
            id="appointment-pet"
            value={petType}
            onChange={(e) => setPetType(e.target.value)}
            className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm text-night focus:border-brand focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          >
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label
          htmlFor="appointment-message"
          className="mb-1 block text-sm font-bold text-night dark:text-white"
        >
          Message
        </label>
        <textarea
          id="appointment-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm text-night focus:border-brand focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs font-semibold text-red-500">
            {errors.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-strong sm:w-auto"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M8 2v3"></path>
          <path d="M16 2v3"></path>
          <rect x="3" y="3" width="18" height="18" rx="2"></rect>
          <path d="M3 9h18"></path>
          <path d="m9 15 2 2 4-4"></path>
        </svg>
        Book Consultation
      </button>
    </form>
  )
}
