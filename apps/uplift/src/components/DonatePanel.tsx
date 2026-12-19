import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

/**
 * DonatePanel — the interactive subtree of `#donate` as a React island
 * (`client:load`): the five amount chips (`aria-pressed`, $50 preselected
 * exactly like the reference), the mailto CTA whose label follows the
 * selection, and the trust badges. The section heading and intro around it
 * are static `.astro` (Donate.astro). The root is a fragment so the island
 * ships the reference's sibling structure with no wrapper element.
 */

const amounts = ['$25', '$50', '$100', '$250', 'Custom'] as const

const heartHandshakePaths = [
  'M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762',
]
const shieldCheckPaths = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'm9 12 2 2 4-4',
]
const awardPaths = [
  'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526',
]
const awardCircles = [{ cx: '12', cy: '8', r: '6' }]

const badges = [
  { paths: shieldCheckPaths, circles: [], label: '100% Tax Deductible' },
  { paths: awardPaths, circles: awardCircles, label: 'Charity Navigator 4-Star' },
] as const

export function DonatePanel() {
  const [selected, setSelected] = useState<string>('$50')

  return (
    <>
      <div
        role="group"
        aria-label="Donation amount"
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        {amounts.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => setSelected(amount)}
            aria-pressed={selected === amount}
            className={cn(
              'rounded-full border-2 px-6 py-3 text-base font-bold transition-colors',
              selected === amount
                ? 'border-primary-500 bg-primary-600 text-white'
                : 'border-gray-600 bg-gray-800 text-gray-200 hover:border-primary-500 hover:text-white',
            )}
          >
            {amount}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="mailto:donate@uplift.org?subject=Donation"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700"
        >
          <Glyph paths={heartHandshakePaths} className="h-5 w-5" />
          Donate {selected}
        </a>
      </div>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-6">
        {badges.map((badge) => (
          <li
            key={badge.label}
            className="flex items-center gap-2 text-sm font-medium text-gray-300"
          >
            <Glyph
              paths={badge.paths}
              circles={badge.circles}
              className="h-5 w-5 text-primary-400"
            />
            {badge.label}
          </li>
        ))}
      </ul>
    </>
  )
}

export default DonatePanel
