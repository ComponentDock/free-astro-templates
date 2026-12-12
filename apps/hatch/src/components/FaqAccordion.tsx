import { useState } from 'react'

const questions = [
  {
    question: 'Are your Templates responsive?',
    answer:
      'Yes, absolutely. Fast, responsive, and pixel-perfect at every breakpoint — from phones to widescreen desktops.',
  },
  {
    question: 'Does it have all the plugin as mentioned?',
    answer:
      'Every plugin listed on the feature sheet is included and wired up, with documented setup steps for each one.',
  },
  {
    question: 'Can i use the these theme for my client?',
    answer:
      'Sure. The template is free to use in personal and commercial client projects, no attribution required.',
  },
] as const

/**
 * FAQ accordion island — single-open expand/collapse across the three
 * questions (aria-expanded + answer visibility) is genuine behaviour; the
 * section heading and stats row live in the static `Faq.astro` wrapper.
 * ChevronDown lucide geometry inlined as an SVG path.
 */
export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      {questions.map((item, index) => {
        const open = openIndex === index
        return (
          <div
            key={item.question}
            className="border border-gray-100 bg-paper dark:border-gray-800 dark:bg-gray-900"
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold text-night dark:text-white"
              >
                {item.question}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 shrink-0 text-primary-600 transition-transform ${
                    open ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </h3>
            <div hidden={!open}>
              <p className="px-6 pb-5 text-sm leading-relaxed text-muted dark:text-gray-400">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
