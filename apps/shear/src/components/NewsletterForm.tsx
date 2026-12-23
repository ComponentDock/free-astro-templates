/**
 * NewsletterForm — the footer's newsletter column (island). The reference
 * wires `onSubmit` to `event.preventDefault()` and nothing else: no
 * validation, no state, no reset — a plain submit must not reload the page.
 */
export function NewsletterForm() {
  return (
    <form
      className="mt-5 flex gap-2"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <input
        type="email"
        placeholder="Email"
        aria-label="Email address"
        className="h-10 w-full flex-1 rounded-lg border border-gray-300 bg-white px-3 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-950 dark:text-white"
      />
      <button
        type="submit"
        className="h-10 shrink-0 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Send
      </button>
    </form>
  )
}

export default NewsletterForm
