import type { SubmitEvent } from 'react'

/**
 * Search demo island: the design's search bar must accept typing and must
 * NOT navigate away on submit (the reference design is a static demo with a
 * live search field). Preventing navigation is behaviour, so this ships as a
 * `client:load` island instead of static markup.
 */
export default function SearchForm() {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative mx-auto mb-5 mt-8 w-full max-w-[420px] pr-[120px]"
    >
      <label htmlFor="vista-search" className="sr-only">
        Search
      </label>
      <input
        id="vista-search"
        type="text"
        placeholder="Search..."
        className="h-10 w-full border-none bg-brand px-4 text-lg text-white placeholder:text-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />
      <button
        type="submit"
        className="absolute right-0 top-0 h-10 w-[120px] bg-accent text-base font-normal uppercase text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Search
      </button>
    </form>
  )
}
