import { useState } from 'react'

const faqs = [
  {
    question: 'Is Tandem really free to use?',
    answer:
      'Yes, Tandem is completely free to use — download it today and start building without paying a cent.',
  },
  {
    question: 'Can I customize the design?',
    answer:
      'Absolutely — every section, color, and layout block is built to be easily editable, so the page can match your brand.',
  },
  {
    question: 'Does Tandem support my app platform?',
    answer:
      'Tandem works for iOS, Android, and the web, with responsive layouts that look great on every device.',
  },
] as const

/**
 * FAQ accordion island — expand/collapse state (aria-expanded + answer
 * visibility, one question open at a time) is genuine behaviour; the section
 * heading lives in the static `Faq.astro` wrapper.
 */
export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-14 space-y-4">
      {faqs.map((faq, index) => {
        const open = openIndex === index
        return (
          <div
            key={faq.question}
            className="rounded-xl border-l-4 border-primary-600 bg-white shadow-sm dark:bg-gray-900"
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <h3 className="font-display text-lg font-semibold text-ink dark:text-white">
                {faq.question}
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 text-primary-600 transition-transform ${open ? 'rotate-180' : ''}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {open && (
              <p
                id={`faq-answer-${index}`}
                className="border-t border-gray-100 px-6 py-5 leading-relaxed text-muted dark:border-gray-800 dark:text-gray-400"
              >
                {faq.answer}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
