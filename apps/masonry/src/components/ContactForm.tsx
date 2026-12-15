import { useState, type ChangeEvent, type SubmitEvent } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * ContactForm — a React island: the message form's controlled inputs
 * and the client-side email validation (the error line and the field
 * reset cannot exist in static markup). The heading and the contact
 * info column around it are static `.astro`.
 */
export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:col-span-3">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-semibold text-ink dark:text-white">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)}
            placeholder="John Doe"
            className="mt-2 w-full rounded-none border border-gray-300 bg-paper px-4 py-3 text-sm text-ink placeholder:text-gray-400 focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-semibold text-ink dark:text-white">
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
            placeholder="john@example.com"
            className="mt-2 w-full rounded-none border border-gray-300 bg-paper px-4 py-3 text-sm text-ink placeholder:text-gray-400 focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold text-ink dark:text-white">
          Your Message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
          placeholder="Tell us about your project…"
          rows={5}
          className="mt-2 w-full rounded-none border border-gray-300 bg-paper px-4 py-3 text-sm text-ink placeholder:text-gray-400 focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-none bg-brand px-10 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-dark"
      >
        Send Message
      </button>
    </form>
  )
}
