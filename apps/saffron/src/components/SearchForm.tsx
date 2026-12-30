import type { SubmitEvent } from 'react'
import { Search } from 'lucide-react'
import { searchPlaceholder } from '../data'

/**
 * SearchForm island — the sidebar's underline search field. The design
 * is a static demo with a live search field: typing must work and
 * submit must NOT navigate, so the form ships as a client:load island
 * instead of static markup.
 */
export function SearchForm() {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative flex items-center border-b border-[#bbbbbb]"
    >
      <label htmlFor="sidebar-search" className="sr-only">
        Search articles
      </label>
      <input
        id="sidebar-search"
        type="search"
        placeholder={searchPlaceholder}
        className="w-full bg-transparent py-3 pl-5 pr-12 text-sm outline-none"
      />
      <button
        type="submit"
        aria-label="Search articles"
        className="absolute right-5 text-muted transition-colors hover:text-brand"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  )
}

export default SearchForm
