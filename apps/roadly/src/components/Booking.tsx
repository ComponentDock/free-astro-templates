import type { SubmitEvent } from 'react'
import { Button } from '@free-astro-templates/ui'
import Glyph from './Glyph'
import {
  calendarDaysPaths,
  calendarDaysRects,
  clockCircles,
  clockPaths,
  mapPinCircles,
  mapPinPaths,
} from './glyphs'

const fields = [
  {
    id: 'pickup-location',
    label: 'Pick-up location',
    type: 'text',
    placeholder: 'City, Airport, Station, etc',
  },
  {
    id: 'dropoff-location',
    label: 'Drop-off location',
    type: 'text',
    placeholder: 'City, Airport, Station, etc',
  },
] as const

const dateFields = [
  { id: 'pickup-date', label: 'Pick-up date', type: 'date' },
  { id: 'dropoff-date', label: 'Drop-off date', type: 'date' },
] as const

/**
 * Booking — the hero's white "Make your trip" card (island): the band's
 * only state is the form submit, which the reference prevents from
 * navigating away. Fields ship `noValidate` as in the reference.
 */
export function Booking() {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
      <h2 className="font-display text-2xl font-extrabold text-ink">Make your trip</h2>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        {fields.map((field) => (
          <div key={field.id}>
            <label
              htmlFor={field.id}
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-mist"
            >
              {field.label}
            </label>
            <div className="relative">
              <Glyph
                paths={mapPinPaths}
                circles={mapPinCircles}
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand"
              />
              <input
                id={field.id}
                type={field.type}
                placeholder={field.placeholder}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
            </div>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-4">
          {dateFields.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-mist"
              >
                {field.label}
              </label>
              <div className="relative">
                <Glyph
                  paths={calendarDaysPaths}
                  rects={calendarDaysRects}
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand"
                />
                <input
                  id={field.id}
                  type={field.type}
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
              </div>
            </div>
          ))}
        </div>
        <div>
          <label
            htmlFor="pickup-time"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-mist"
          >
            Pick-up time
          </label>
          <div className="relative">
            <Glyph
              paths={clockPaths}
              circles={clockCircles}
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand"
            />
            <input
              id="pickup-time"
              type="time"
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>
        </div>
        <Button type="submit" size="lg" className="w-full">
          Search Vehicle
        </Button>
      </form>
    </div>
  )
}

export default Booking
