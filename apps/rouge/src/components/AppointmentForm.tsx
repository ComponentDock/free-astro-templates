import { useState, type SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * AppointmentForm — the footer's "Make an appointment" column (island). The
 * reference wires `onSubmit` to `preventDefault()`, validates the email
 * against its own pattern (malformed → `role="alert"` error, form stays),
 * and on success swaps the form for the `role="status"` confirmation and
 * clears all four fields. `noValidate` — no native constraint validation.
 */
export function AppointmentForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSent(true)
    setName('')
    setEmail('')
    setService('')
    setMessage('')
  }

  if (sent) {
    return (
      <p role="status" className="mt-5 rounded-lg bg-rouge-600/20 px-4 py-3 text-sm text-rouge-200">
        Thanks! Your appointment request has been received.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
      <label htmlFor="appt-name" className="sr-only">
        Your Name
      </label>
      <input
        id="appt-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Your Name"
        className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-rouge-400 focus:outline-none"
      />
      <label htmlFor="appt-email" className="sr-only">
        Your E-mail
      </label>
      <input
        id="appt-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Your E-mail"
        className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-rouge-400 focus:outline-none"
      />
      <label htmlFor="appt-service" className="sr-only">
        Service you need
      </label>
      <input
        id="appt-service"
        type="text"
        value={service}
        onChange={(event) => setService(event.target.value)}
        placeholder="Service you need"
        className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-rouge-400 focus:outline-none"
      />
      <label htmlFor="appt-message" className="sr-only">
        Your Message
      </label>
      <textarea
        id="appt-message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Your Message"
        rows={3}
        className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-rouge-400 focus:outline-none"
      />
      {error && (
        <p role="alert" className="text-sm font-medium text-rouge-300">
          {error}
        </p>
      )}
      <Button
        type="submit"
        className="w-full rounded-lg bg-rouge-600 font-semibold uppercase tracking-wide hover:bg-rouge-700"
      >
        Submit
      </Button>
    </form>
  )
}

export default AppointmentForm
