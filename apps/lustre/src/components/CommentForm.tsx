import { useState, type SubmitEvent } from 'react'

/**
 * CommentForm island (`client:load`, mounted inside the static
 * `Footer.astro`): the "Leave a comment" form's submit → `role="status"`
 * success swap (no page reload). SSR ships the untouched form with the four
 * required inputs. Typed `SubmitEvent<HTMLFormElement>` — the legacy
 * `FormEvent` handler type is deprecated in this repo's React types
 * (archon/appmint pattern).
 */
export function CommentForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const inputClasses =
    'w-full border-b border-white/30 bg-transparent px-1 py-2 text-sm text-white focus:border-gold-500 focus:outline-none'
  const labelClasses = 'block'
  const legendClasses = 'mb-1 block text-xs font-semibold uppercase tracking-wider text-white/60'

  if (submitted) {
    return (
      <p className="mt-6 text-white/80" role="status">
        Thank you! Your message has been sent.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
      <label className={labelClasses}>
        <span className={legendClasses}>Name</span>
        <input type="text" required className={inputClasses} />
      </label>
      <label className={labelClasses}>
        <span className={legendClasses}>E-mail</span>
        <input type="email" required className={inputClasses} />
      </label>
      <label className={`${labelClasses} sm:col-span-2`}>
        <span className={legendClasses}>Subject</span>
        <input type="text" required className={inputClasses} />
      </label>
      <label className={`${labelClasses} sm:col-span-2`}>
        <span className={legendClasses}>Message</span>
        <textarea required rows={4} className={inputClasses}></textarea>
      </label>
      <button
        type="submit"
        className="bg-gold-500 px-8 py-3 text-sm font-bold uppercase tracking-wider text-ink-soft transition-colors hover:bg-gold-400 sm:col-span-2"
      >
        send message
      </button>
    </form>
  )
}

export default CommentForm
