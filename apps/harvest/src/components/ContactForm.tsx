import { useState, type SubmitEvent } from 'react'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

/**
 * Contact form island — controlled fields that reset on submit without
 * navigating away (the design's demo form never posts anywhere). Static
 * markup cannot clear fields, so this ships as a `client:load` island; the
 * section headings and contact details live in `Contact.astro`.
 */
export default function ContactForm() {
  const [form, setForm] = useState(initialForm)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setForm(initialForm)
  }

  function update(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 grid gap-5 rounded-lg bg-paper p-8 dark:bg-gray-800"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            className="mt-2 h-11 w-full rounded-md border border-transparent bg-white px-4 text-sm text-gray-900 focus:border-brand focus:outline-none dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Your Email
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            className="mt-2 h-11 w-full rounded-md border border-transparent bg-white px-4 text-sm text-gray-900 focus:border-brand focus:outline-none dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          value={form.subject}
          onChange={(event) => update('subject', event.target.value)}
          className="mt-2 h-11 w-full rounded-md border border-transparent bg-white px-4 text-sm text-gray-900 focus:border-brand focus:outline-none dark:bg-gray-700 dark:text-white"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Message
        </label>
        <textarea
          id="message"
          rows={7}
          value={form.message}
          onChange={(event) => update('message', event.target.value)}
          placeholder="Write your notes or questions here..."
          className="mt-2 w-full rounded-md border border-transparent bg-white px-4 py-3 text-sm text-gray-900 focus:border-brand focus:outline-none dark:bg-gray-700 dark:text-white"
        />
      </div>
      <button
        type="submit"
        className="justify-self-start rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
      >
        Send Message
      </button>
    </form>
  )
}
