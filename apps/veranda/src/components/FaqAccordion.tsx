import { useState } from 'react'
import { FAQS } from '../content'

function PlusIcon() {
  return (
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
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

/**
 * Five exclusive rows: opening one closes whichever row was open, and only
 * the open panel is mounted, so nothing hidden is still reachable by a screen
 * reader. The plus disc rotates 45° into a cross. The band's pill/heading/
 * lede live in the static `Faq.astro` wrapper; this island owns the rows.
 */
export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
      {FAQS.map((faq, index) => {
        const open = openIndex === index

        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="text-base font-semibold text-gray-900">{faq.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 flex-none items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-transform duration-200${
                    open ? ' rotate-45' : ''
                  }`}
                >
                  <PlusIcon />
                </span>
              </button>
            </h3>
            {open ? (
              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-label={faq.question}
                className="animate-slide-up pb-6 text-sm leading-relaxed text-gray-600"
              >
                {faq.answer}
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
