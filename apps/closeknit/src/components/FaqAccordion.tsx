import { useState } from 'react'
import { FAQS } from '../content'

function PlusIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 text-gray-700 transition-transform${rotated ? ' rotate-45' : ''}`}
      aria-hidden="true"
    >
      <path d="M5 12h14"></path>
      <path d="M12 5v14"></path>
    </svg>
  )
}

/**
 * Exclusive accordion: opening a row closes whichever row was open, the panel
 * is removed from the tree when collapsed, and the disc rotates 45° into an
 * ×. The first row ships closed. The band's pill/heading/lede live in the
 * static `Faq.astro` wrapper; this island owns the rows.
 */
export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <ul className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
      {FAQS.map((faq, index) => {
        const expanded = open === index
        return (
          <li key={faq.question}>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setOpen(expanded ? null : index)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-semibold text-gray-900">{faq.question}</span>
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-gray-100">
                <PlusIcon rotated={expanded} />
              </span>
            </button>
            {expanded && (
              <div id={`faq-panel-${index}`} className="pb-5 text-sm leading-relaxed text-gray-600">
                {faq.answer}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
