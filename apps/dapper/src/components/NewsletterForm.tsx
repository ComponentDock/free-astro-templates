/**
 * NewsletterForm — the footer's newsletter column (island). The reference
 * wires `onSubmit` to `event.preventDefault()` and nothing else: no
 * validation, no state, no reset — a plain submit must not reload the page.
 * The input keeps the reference's `required` attribute (native, since the
 * reference does no custom validation).
 */
export function NewsletterForm() {
  return (
    <form
      className="mt-5 flex"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <input
        type="email"
        required
        placeholder="Enter email address"
        aria-label="Enter email address"
        className="h-10 w-full flex-1 rounded-l-full border border-gray-700 bg-gray-900 px-4 text-sm text-white outline-none transition-colors focus:border-brand-light"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="h-10 shrink-0 rounded-r-full bg-gradient-to-r from-brand to-brand-light px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Send
      </button>
    </form>
  )
}

export default NewsletterForm
