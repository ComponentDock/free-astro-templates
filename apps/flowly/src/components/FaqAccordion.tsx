import { useState } from 'react'

const items = [
  {
    question: 'How do I get started with Flowly?',
    answer:
      'Sign up for a free account, invite your team, and follow the guided onboarding to create your first project in minutes.',
  },
  {
    question: 'Is there a free trial available?',
    answer:
      'Yes — every plan starts with a 14-day free trial. No credit card required to get started.',
  },
  {
    question: 'Can I switch between plans?',
    answer:
      'Absolutely. You can upgrade, downgrade, or cancel at any time, and we prorate the difference automatically.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. We use encryption in transit and at rest, regular security audits, and never sell your data.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards, PayPal, and bank transfers for annual enterprise billing.',
  },
  {
    question: 'How can I contact support?',
    answer:
      'Reach us 24/7 via in-app chat or email at support@flowly.com — a real human always answers.',
  },
] as const

/**
 * FAQ accordion island — single-open expand/collapse across the six
 * questions (aria-expanded + answer visibility) is genuine behaviour; the
 * section heading lives in the static `Faq.astro` wrapper. ChevronDown
 * lucide geometry inlined as an SVG path.
 */
export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-12 space-y-4">
      {items.map((faq, index) => {
        const open = openIndex === index
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-800"
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-base font-bold text-ink dark:text-white">
                  {faq.question}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 shrink-0 text-primary-600 transition-transform dark:text-primary-400 ${
                    open ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </h3>
            <div hidden={!open}>
              <p className="px-6 pb-5 text-sm leading-relaxed text-mist dark:text-gray-400">
                {faq.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
