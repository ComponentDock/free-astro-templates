/**
 * Contact form — the footer's React island: four fields whose submit must
 * not navigate or reload the page, matching the React reference. The footer
 * shell around it (heading, contact details, bottom bar, socials) is static
 * `.astro` markup.
 */
export default function ContactForm() {
  return (
    <form
      aria-label="Contact form"
      onSubmit={(event) => event.preventDefault()}
      className="rounded-md bg-white/10 p-8 backdrop-blur"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            aria-label="Your name"
            className="w-full rounded-full border border-white/30 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="sr-only">
            Your email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="Your email"
            aria-label="Your email"
            className="w-full rounded-full border border-white/30 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-subject" className="sr-only">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Subject"
          aria-label="Subject"
          className="w-full rounded-full border border-white/30 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
        />
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="sr-only">
          Your message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Your message"
          aria-label="Your message"
          className="w-full rounded-2xl border border-white/30 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="mt-6 rounded-full bg-white px-10 py-3 text-sm font-medium text-primary-500 transition-colors hover:bg-primary-600 hover:text-white"
      >
        Submit
      </button>
    </form>
  )
}
