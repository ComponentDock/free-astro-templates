import { useState, type SubmitEvent } from 'react'
import { Search, X } from 'lucide-react'

/* The search form half of the top header bar — the only stateful part
   of that band (typed query + clear button), so it is the island; the
   bar around it (photo overlay + social icons) is static `.astro`. */
export function SearchForm() {
  const [query, setQuery] = useState('')

  // The React reference types this `FormEvent`; the installed React types
  // deprecate it, so the handler takes `SubmitEvent` (archon/appmint pattern).
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="flex items-center gap-2">
      <label htmlFor="topbar-search" className="sr-only">
        Search
      </label>
      <input
        id="topbar-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search..."
        className="h-9 w-40 border border-white/30 bg-white/10 px-3 text-sm text-white outline-none placeholder:text-white/60 focus:border-brand sm:w-56"
      />
      {query !== '' && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setQuery('')}
          className="text-white/80 transition-colors hover:text-brand"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <button
        type="submit"
        aria-label="Submit search"
        className="text-white transition-colors hover:text-brand"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  )
}

export default SearchForm
