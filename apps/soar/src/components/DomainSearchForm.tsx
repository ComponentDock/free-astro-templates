import { useState, type SubmitEvent } from 'react'

/**
 * Domain search island — the query input must clear on submit without
 * navigating away, which is behaviour static markup cannot provide. The
 * section heading, blurb and TLD price list live in the static
 * `DomainSearch.astro`.
 */
export default function DomainSearchForm() {
  const [query, setQuery] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setQuery('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="domain-query" className="sr-only">
        Domain name
      </label>
      <input
        id="domain-query"
        type="text"
        required
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Find your domain name"
        className="w-full min-w-0 rounded-full border border-gray-200 bg-gray-50 px-5 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-limegreen px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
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
          {/* lucide Search */}
          <path d="m21 21-4.34-4.34" />
          <circle cx="11" cy="11" r="8" />
        </svg>
        Search
      </button>
    </form>
  )
}
