import { useState } from 'react'

const tabs = [
  {
    label: 'Next gen VPS',
    heading: 'Next gen VPS hosting',
    copy: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.',
    icon: <ServerIcon />,
  },
  {
    label: 'Performance',
    heading: 'Performance VPS hosting',
    copy: 'A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.',
    icon: <GaugeIcon />,
  },
  {
    label: 'Effectiveness',
    heading: 'Effective VPS hosting',
    copy: 'Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life. One day however a small line of blind text by the name of Lorem Ipsum decided to leave.',
    icon: <ZapIcon />,
  },
] as const

function ServerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      {/* lucide Server */}
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  )
}

function GaugeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      {/* lucide Gauge */}
      <path d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  )
}

function ZapIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      {/* lucide Zap */}
      <path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />
    </svg>
  )
}

/**
 * How-it-works tabs island — the tablist/tabpanel swap needs state
 * (activating a tab rewrites the heading and copy below), so this pair
 * ships as one React island; the section heading lives in the static
 * `HowItWorks.astro`.
 */
export default function HowItWorksTabs() {
  const [active, setActive] = useState(0)
  const current = tabs[active]

  return (
    <>
      <div
        role="tablist"
        aria-label="Hosting options"
        className="mx-auto mt-12 flex max-w-2xl justify-center gap-2 rounded-full bg-gray-100 p-2 dark:bg-gray-900"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`howitworks-tab-${index}`}
            aria-selected={active === index}
            aria-controls="howitworks-panel"
            onClick={() => setActive(index)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
              active === index
                ? 'bg-primary-400 text-white shadow'
                : 'text-gray-600 hover:text-primary-400 dark:text-gray-300 dark:hover:text-primary-300'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id="howitworks-panel"
        role="tabpanel"
        aria-labelledby={`howitworks-tab-${active}`}
        className="mx-auto mt-12 max-w-3xl text-center"
      >
        <h3 className="font-display text-2xl font-semibold text-gray-900 dark:text-gray-100">
          {current?.heading}
        </h3>
        <p className="mt-4 leading-relaxed text-gray-500 dark:text-gray-400">{current?.copy}</p>
      </div>
    </>
  )
}
