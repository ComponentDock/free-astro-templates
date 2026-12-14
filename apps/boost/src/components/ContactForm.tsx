/**
 * ContactForm — the second React island: the contact form resets every
 * field on a valid submit without navigating (behaviour static markup
 * cannot provide). The contact CTA band and info column stay static
 * `.astro` around it, matching the React reference's form markup.
 */
export default function ContactForm() {
  const fields = [
    { id: 'first-name', label: 'First Name', type: 'text' },
    { id: 'last-name', label: 'Last Name', type: 'text' },
    { id: 'email', label: 'Email', type: 'email' },
    { id: 'subject', label: 'Subject', type: 'text' },
  ] as const

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.reset()
      }}
      className="rounded-xl border border-line bg-white p-8 dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.id} className={field.id === 'subject' ? 'sm:col-span-2' : ''}>
            <label
              htmlFor={field.id}
              className="block text-sm font-medium text-ink dark:text-white"
            >
              {field.label}
            </label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              required
              className="mt-2 w-full rounded border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>
        ))}
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-medium text-ink dark:text-white">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-2 w-full rounded border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        />
      </div>
      <button
        type="submit"
        className="mt-6 rounded bg-brand px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-95"
      >
        Send Message
      </button>
    </form>
  )
}
