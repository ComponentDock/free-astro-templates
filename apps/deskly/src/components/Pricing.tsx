import { useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import { checkPaths } from './glyphs'

interface Plan {
  name: string
  monthly: number
  annual: number
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

const plans: Plan[] = [
  {
    name: 'Hot Desk',
    monthly: 199,
    annual: 159,
    description: 'Flexible seating in our open lounge for the independent worker.',
    features: [
      'Access to open lounge',
      'High-speed WiFi',
      'Free coffee & snacks',
      'Community events',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Dedicated Desk',
    monthly: 349,
    annual: 279,
    description: 'Your own desk and storage in a shared floor, ready daily.',
    features: [
      'Personal desk + storage',
      '24/7 building access',
      '2 meeting room hours/mo',
      'Mail & package handling',
      'Priority event invites',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Private Office',
    monthly: 799,
    annual: 639,
    description: 'A lockable office for teams of 2–12 with room to grow.',
    features: [
      'Lockable private office',
      'Furniture included',
      '10 meeting room hours/mo',
      'Dedicated support manager',
      'Custom branding options',
    ],
    cta: 'Get Started',
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="bg-gray-50 py-20 lg:py-28 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Flexible Plans for Every Team
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Month-to-month or save 20% with annual billing. No hidden fees, cancel anytime.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white p-1.5 dark:border-gray-700 dark:bg-gray-800">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              aria-pressed={!annual}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                !annual
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              aria-pressed={annual}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                annual
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
              )}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition-shadow hover:shadow-lg dark:bg-gray-800',
                plan.popular
                  ? 'border-primary-600 ring-2 ring-primary-600/20 dark:border-primary-500'
                  : 'border-gray-200 dark:border-gray-700',
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-gray-900 dark:text-white">
                  ${annual ? plan.annual : plan.monthly}
                </span>
                <span className="text-sm font-medium text-gray-500">
                  /month{annual && ', billed annually'}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <Glyph
                      paths={checkPaths}
                      className="mt-0.5 h-4 w-4 shrink-0 text-secondary-600"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href="#contact"
                variant={plan.popular ? 'primary' : 'outline'}
                className="mt-8 w-full rounded-full"
              >
                {plan.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
