import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * FaqAccordion — the five-question accordion inside `#faq` as a React
 * island (`client:load`): the reference opens the first answer on load,
 * `aria-expanded` mirrors the state, each panel is a labelled region, and
 * the ChevronDown glyph rotates. The section header around it is static
 * `.astro` (Faq.astro).
 */

const chevronPaths = ['m6 9 6 6 6-6']

const faqs = [
  {
    question: 'Are my donations tax-deductible?',
    answer:
      'Yes. Uplift is a registered 501(c)(3) nonprofit, and every donation you make is tax-deductible to the extent allowed by law. You will receive a receipt by email.',
  },
  {
    question: 'How are my funds allocated?',
    answer:
      '85% of every donation goes directly to our programs on the ground. The remaining 15% covers fundraising and administration, and we publish an annual report with full details.',
  },
  {
    question: 'Can I volunteer remotely?',
    answer:
      'Absolutely. We have virtual volunteering opportunities in mentoring, translation, design and fundraising that you can join from anywhere in the world.',
  },
  {
    question: 'Can I set up a recurring donation?',
    answer:
      'Yes. You can choose to give monthly, quarterly or annually — and you can pause or change your recurring gift at any time.',
  },
  {
    question: 'Do you work internationally?',
    answer:
      'We partner with local organizations in 15 countries across Latin America, Africa and Southeast Asia, always led by community members themselves.',
  },
] as const

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mt-12 space-y-4">
      {faqs.map((faq, index) => {
        const open = openIndex === index
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900"
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-gray-900 transition-colors hover:text-primary-600 dark:text-white dark:hover:text-primary-400"
              >
                {faq.question}
                <Glyph
                  paths={chevronPaths}
                  className={cn(
                    'h-5 w-5 shrink-0 text-primary-600 transition-transform dark:text-primary-400',
                    open && 'rotate-180',
                  )}
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-label={faq.question}
              className={cn('px-6 pb-5', open ? 'block' : 'hidden')}
            >
              <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FaqAccordion
