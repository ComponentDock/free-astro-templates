import { useState } from 'react'

const faqs = [
  {
    question: 'How to train your pet dog?',
    answer:
      'Start with short, positive sessions and reward good behavior. Consistency and patience matter far more than length.',
  },
  {
    question: 'How to manage your pets?',
    answer:
      'Keep a steady routine for meals, walks, and rest. A calm, predictable schedule helps pets feel secure and happy.',
  },
  {
    question: 'What is the best grooming for your pets?',
    answer:
      'Regular brushing, gentle baths with pet-safe products, and nail trims keep coats healthy and pets comfortable.',
  },
  {
    question: 'What are those requirements for sitting pets?',
    answer:
      'We ask for up-to-date vaccinations, feeding instructions, and emergency contact details before every sitting.',
  },
] as const

/**
 * FAQ accordion island — single-open expand/collapse state (aria-expanded +
 * answer visibility) is genuine behaviour; the section heading lives in the
 * static `Faq.astro` wrapper.
 */
export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="mt-12 space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = open === index
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-lg bg-white shadow-sm dark:bg-gray-800"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold text-night transition-colors hover:text-brand dark:text-white dark:hover:text-brand"
              >
                {faq.question}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 shrink-0 text-brand transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </h3>
            {isOpen && (
              <p
                id={`faq-panel-${index}`}
                className="border-t border-gray-100 px-6 py-5 text-sm font-light leading-relaxed text-gray-500 dark:border-gray-700 dark:text-gray-400"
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
