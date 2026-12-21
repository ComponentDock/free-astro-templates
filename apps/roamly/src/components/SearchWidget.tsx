import { useState, type SubmitEvent } from 'react'
import { Button, cn } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import {
  calendarPaths,
  calendarRects,
  mapPinCircles,
  mapPinPaths,
  usersCircles,
  usersPaths,
} from './glyphs'

const travelerOptions = ['1 Traveler', '2 Travelers', '3 Travelers', '4+ Travelers'] as const

/**
 * SearchWidget — the hero's floating search card (Destination / Check In /
 * Check Out / Travelers + "Search Tours"). The rest of the hero is static
 * `.astro`; this island owns the form validation: an empty destination
 * shows the reference's exact error, typing clears it, a valid submit
 * shows the status panel. The card wrapper ships with the island so the
 * SSR'd HTML matches the reference's floating white card.
 */
export function SearchWidget() {
  const [destination, setDestination] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (value: string) => {
    setDestination(value)
    if (error) {
      setError('')
    }
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!destination.trim()) {
      setError('Please enter a destination')
      setSuccess(false)
      return
    }
    setSuccess(true)
  }

  const inputClasses = (invalid: boolean) =>
    cn(
      'w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white',
      invalid && 'border-red-400',
    )

  return (
    <div className="relative z-10 mt-16 rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800">
      <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="roamly-destination"
            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Destination
          </label>
          <div className="relative mt-1.5">
            <Glyph
              paths={mapPinPaths}
              circles={mapPinCircles}
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            />
            <input
              id="roamly-destination"
              type="text"
              placeholder="Where to?"
              value={destination}
              onChange={(event) => handleChange(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'roamly-destination-error' : undefined}
              className={inputClasses(Boolean(error))}
            />
          </div>
          {error && (
            <p id="roamly-destination-error" className="mt-1 text-xs font-medium text-red-600">
              {error}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="roamly-checkin"
            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Check In
          </label>
          <div className="relative mt-1.5">
            <Glyph
              paths={calendarPaths}
              rects={calendarRects}
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            />
            <input id="roamly-checkin" type="date" className={inputClasses(false)} />
          </div>
        </div>
        <div>
          <label
            htmlFor="roamly-checkout"
            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Check Out
          </label>
          <div className="relative mt-1.5">
            <Glyph
              paths={calendarPaths}
              rects={calendarRects}
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            />
            <input id="roamly-checkout" type="date" className={inputClasses(false)} />
          </div>
        </div>
        <div>
          <label
            htmlFor="roamly-travelers"
            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Travelers
          </label>
          <div className="relative mt-1.5">
            <Glyph
              paths={usersPaths}
              circles={usersCircles}
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            />
            <select
              id="roamly-travelers"
              defaultValue={travelerOptions[0]}
              className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            >
              {travelerOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-end sm:col-span-2 lg:col-span-1">
          <Button
            type="submit"
            size="lg"
            className="w-full rounded-lg bg-primary-600 py-3 font-medium text-white hover:bg-primary-700"
          >
            Search Tours
          </Button>
        </div>
      </form>
      {success && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-primary-50 px-4 py-3 text-sm font-medium text-primary-800 dark:bg-primary-900/50 dark:text-primary-200"
        >
          Thanks! We will find the perfect tours for you.
        </p>
      )}
    </div>
  )
}

export default SearchWidget
