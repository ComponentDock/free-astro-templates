import { useState } from 'react'
import { ButtonLink, cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

interface StateOption {
  name: string
  rate: number
}

/* Fraction of the annual bill the homeowner saves after going solar
   (state-dependent, e.g. sun-hours/utility rates). */
const states: StateOption[] = [
  { name: 'Texas', rate: 0.75 },
  { name: 'California', rate: 0.85 },
  { name: 'Arizona', rate: 0.8 },
  { name: 'Florida', rate: 0.7 },
  { name: 'New York', rate: 0.78 },
] as const

const MIN_BILL = 50
const MAX_BILL = 500
const STEP = 10
const DEFAULT_BILL = 150

function formatCurrency(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')}`
}

/* lucide geometry, extracted from the reference's icon modules */
const calculatorPaths = [
  'M8 6 L16 6',
  'M16 14 L16 18',
  'M16 10h.01',
  'M12 10h.01',
  'M8 10h.01',
  'M12 14h.01',
  'M8 14h.01',
  'M12 18h.01',
  'M8 18h.01',
]
const calculatorRects = [{ width: '16', height: '20', x: '4', y: '2', rx: '2' }]
const dollarSignPaths = ['M12 2 L12 22', 'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6']
const leafPaths = [
  'M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20',
  'M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13',
]
const timerPaths = ['M10 2 L14 2', 'M12 14 L15 11']
const timerCircles = [{ cx: '12', cy: '14', r: '8' }]
const piggyBankPaths = [
  'M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z',
  'M16 10h.01',
  'M2 8v1a2 2 0 0 0 2 2h1',
]

export function SavingsCalculator() {
  const [bill, setBill] = useState(DEFAULT_BILL)
  const [stateName, setStateName] = useState(states[0]!.name)

  const stateIndex = Math.max(
    states.findIndex((option) => option.name === stateName),
    0,
  )
  const rate = states[stateIndex]!.rate
  const annualBill = bill * 12
  const annualSavings = annualBill * rate
  const co2Offset = annualBill * 0.013
  const systemCost = bill * 100
  const paybackPeriod = systemCost / annualSavings
  const totalCost = systemCost * 0.7

  const results = [
    { label: 'Annual Savings', value: formatCurrency(annualSavings), paths: dollarSignPaths },
    {
      label: 'CO2 Offset',
      value: `${co2Offset.toFixed(1)} tons/yr`,
      paths: leafPaths,
    },
    {
      label: 'Payback Period',
      value: `${paybackPeriod.toFixed(1)} yrs`,
      paths: timerPaths,
      circles: timerCircles,
    },
    {
      label: 'Total Cost',
      value: formatCurrency(totalCost),
      paths: piggyBankPaths,
    },
  ] as const

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-900/40 dark:text-primary-400">
          <Glyph paths={calculatorPaths} rects={calculatorRects} className="h-6 w-6" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Estimate Your Savings</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            See how much you could save with solar
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <label
            htmlFor="state"
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            State
          </label>
          <select
            id="state"
            value={stateName}
            onChange={(event) => setStateName(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm font-medium text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          >
            {states.map((option) => (
              <option key={option.name} value={option.name}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="monthly-bill"
              className="text-sm font-semibold text-gray-700 dark:text-gray-300"
            >
              Monthly bill
            </label>
            <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {formatCurrency(bill)}/mo
            </span>
          </div>
          <input
            id="monthly-bill"
            type="range"
            min={MIN_BILL}
            max={MAX_BILL}
            step={STEP}
            value={bill}
            onChange={(event) => setBill(Number(event.target.value))}
            className="mt-2 w-full accent-primary-600"
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{formatCurrency(MIN_BILL)}</span>
            <span>{formatCurrency(MAX_BILL)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {results.map((result) => (
            <div key={result.label} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/60">
              <Glyph
                paths={result.paths}
                {...('circles' in result ? { circles: result.circles } : {})}
                className="h-5 w-5 text-primary-600 dark:text-primary-400"
              />
              <p className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
                {result.value}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{result.label}</p>
            </div>
          ))}
        </div>

        <ButtonLink href="#contact" className={cn('w-full px-6 py-3 text-base font-semibold')}>
          Get Free Assessment
        </ButtonLink>
      </div>
    </div>
  )
}

export default SavingsCalculator
