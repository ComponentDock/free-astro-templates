import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * Faq — the whole `#faq` section as an island: the four-question
 * accordion (one panel open at a time, first open on load).
 * lucide geometry (ChevronDown) is inlined as an SVG path.
 */
const faqs = [
  {
    question: 'What is an AI agent and how is it different from a chatbot?',
    answer:
      'An AI agent is an autonomous system that can reason, plan, use tools, and take actions to accomplish goals. Unlike simple chatbots that respond to messages, agents can break down complex tasks, access external APIs, query databases, write code, and iterate on their own output.',
  },
  {
    question: 'Which LLM providers does Cortex support?',
    answer:
      'Cortex supports all major LLM providers, including OpenAI, Anthropic, Google, Meta, and Mistral — plus any OpenAI-compatible API. You can mix providers within a single workflow to optimize cost and quality.',
  },
  {
    question: 'How does pricing work for agent executions?',
    answer:
      'Cortex charges based on agent executions, not LLM tokens. You bring your own API keys, and every execution includes orchestration, memory, tool calls, and monitoring at no extra cost.',
  },
  {
    question: 'Can I deploy agents in my own infrastructure?',
    answer:
      'Yes. Cortex offers both cloud-hosted and self-hosted deployment options. Enterprise customers can deploy on their own AWS, GCP, or Azure infrastructure with full data residency.',
  },
] as const

const chevronPaths = ['m6 9 6 6 6-6']

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20 dark:bg-gray-950 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Common questions about the Cortex platform and AI agent development.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const open = openIndex === index
            const panelId = `faq-panel-${index}`
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-gray-900 transition-colors hover:text-primary-600 dark:text-white dark:hover:text-primary-400"
                  >
                    {faq.question}
                    <Glyph
                      paths={chevronPaths}
                      className={cn(
                        'h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200',
                        open && 'rotate-180',
                      )}
                    />
                  </button>
                </h3>
                <div id={panelId} hidden={!open} className="px-6 pb-6">
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Faq
