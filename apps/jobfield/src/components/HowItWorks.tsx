import { useState } from 'react'
import { cn } from '@free-astro-templates/ui'
import { Glyph } from './Glyph'

interface Step {
  number: string
  title: string
  description: string
  paths: readonly string[]
  circles?: readonly { cx: string; cy: string; r: string; fill?: string }[]
  rects?: readonly { x: string; y: string; width: string; height: string; rx?: string }[]
}

const userCircle2Paths = ['M17.925 20.056a6 6 0 0 0-11.851.001']
const userCircle2Circles = [
  { cx: '12', cy: '11', r: '4' },
  { cx: '12', cy: '12', r: '10' },
]
const searchPaths = ['m21 21-4.34-4.34']
const searchCircles = [{ cx: '11', cy: '11', r: '8' }]
const rocketPaths = [
  'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',
  'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09',
  'M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z',
  'M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05',
]
const briefcasePaths = ['M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16']
const briefcaseRects = [{ x: '2', y: '6', width: '20', height: '14', rx: '2' }]
const usersPaths = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
]
const usersCircles = [{ cx: '9', cy: '7', r: '4' }]
const handshakePaths = [
  'm11 17 2 2a1 1 0 1 0 3-3',
  'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
  'm21 3 1 11h-2',
  'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
  'M3 4h8',
]

const seekers: Step[] = [
  {
    number: '01',
    title: 'Create Your Profile',
    description:
      'Build a standout profile showcasing your skills, experience, and career goals. Upload your resume and let employers find you.',
    paths: userCircle2Paths,
    circles: userCircle2Circles,
  },
  {
    number: '02',
    title: 'Discover Opportunities',
    description:
      'Search and filter thousands of jobs by role, location, salary, and more. Get personalized recommendations.',
    paths: searchPaths,
    circles: searchCircles,
  },
  {
    number: '03',
    title: 'Apply & Get Hired',
    description:
      'Apply with one click, track your applications, and connect directly with hiring managers.',
    paths: rocketPaths,
  },
]

const employers: Step[] = [
  {
    number: '01',
    title: 'Post Your Opening',
    description:
      'Create compelling job listings in minutes. Specify requirements, benefits, and company culture.',
    paths: briefcasePaths,
    rects: briefcaseRects,
  },
  {
    number: '02',
    title: 'Review Candidates',
    description:
      'Access a curated pool of pre-screened talent. Use smart filters to find candidates that fit.',
    paths: usersPaths,
    circles: usersCircles,
  },
  {
    number: '03',
    title: 'Hire Top Talent',
    description:
      'Schedule interviews, collaborate with your team, and make offers — all within the platform.',
    paths: handshakePaths,
  },
]

type Audience = 'seekers' | 'employers'

/**
 * HowItWorks — the whole `#how-it-works` band as an island: the
 * "For Job Seekers" / "For Employers" `aria-pressed` tab toggle switches
 * the three numbered step cards. SSR ships the job-seeker steps.
 */
export function HowItWorks() {
  const [audience, setAudience] = useState<Audience>('seekers')
  const steps = audience === 'seekers' ? seekers : employers

  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
            Your Path to Success
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Whether you&rsquo;re searching for your next role or building your team, Jobfield makes
            it simple.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
            <button
              type="button"
              onClick={() => setAudience('seekers')}
              aria-pressed={audience === 'seekers'}
              className={cn(
                'rounded-lg px-6 py-3 text-sm font-semibold transition-colors',
                audience === 'seekers'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-900 hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700',
              )}
            >
              For Job Seekers
            </button>
            <button
              type="button"
              onClick={() => setAudience('employers')}
              aria-pressed={audience === 'employers'}
              className={cn(
                'rounded-lg px-6 py-3 text-sm font-semibold transition-colors',
                audience === 'employers'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-900 hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700',
              )}
            >
              For Employers
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                  <Glyph
                    paths={step.paths}
                    circles={step.circles}
                    rects={step.rects}
                    className="h-6 w-6"
                  />
                </span>
                <span className="text-sm font-bold text-gray-300 dark:text-gray-600">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
