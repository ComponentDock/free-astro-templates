/**
 * NewsletterForm — the second React island: the footer's newsletter
 * input clears on submit (behaviour static markup cannot provide). The
 * footer columns stay static `.astro` around it.
 */
export default function NewsletterForm() {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.reset()
      }}
      className="mt-5 flex gap-2"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        placeholder="Email address"
        className="w-full rounded border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-brand dark:border-gray-700 dark:bg-gray-900 dark:text-white"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center gap-1.5 rounded bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:brightness-95"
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
          {/* lucide Send */}
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
          <path d="m21.854 2.147-10.94 10.939"></path>
        </svg>
        Send
      </button>
    </form>
  )
}
