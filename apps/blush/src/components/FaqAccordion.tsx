import { useState } from 'react'

const questions = [
  {
    question: 'How do I get started?',
    answer:
      'Download the app from the store of your choice, create a free account, and follow the in-app tour to set up your workspace in minutes.',
  },
  {
    question: 'Is Blush available on mobile?',
    answer:
      'Yes — Blush ships as a mobile app for both iOS and Android, with the same experience across phones, tablets, and the web.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      'Absolutely. Plans are month-to-month and you can cancel from your account settings at any time, no questions asked.',
  },
] as const

/**
 * FAQ accordion island — expand/collapse state (aria-expanded + answer
 * visibility, one question open at a time) is genuine behaviour; the
 * section heading, blurb and the static "Used worldwide" map card live
 * in the `Faq.astro` wrapper. lucide ChevronDown geometry inlined.
 */
export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-8 space-y-3">
      {questions.map((item, index) => {
        const open = openIndex === index
        return (
          <div
            key={item.question}
            className="rounded-xl border border-primary-100 bg-white dark:border-gray-800 dark:bg-gray-950"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-ink dark:text-gray-100"
            >
              <span>{item.question}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 text-primary-400 transition-transform ${open ? 'rotate-180' : ''}`}
              >
                {/* lucide ChevronDown */}
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {open && (
              <p className="px-5 pb-4 text-sm leading-relaxed text-smoke dark:text-gray-400">
                {item.answer}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
