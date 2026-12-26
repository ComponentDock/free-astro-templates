import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from './SearchBar'
import { SEARCH_EVENT, type ModelFilters } from '../data/models'

/** Collect every `catwalk:search` detail published during a callback. */
async function captureSearches(run: () => Promise<void> | void) {
  const events: ModelFilters[] = []
  const listener = (event: Event) => events.push((event as CustomEvent<ModelFilters>).detail)
  window.addEventListener(SEARCH_EVENT, listener)
  try {
    await run()
    return events
  } finally {
    window.removeEventListener(SEARCH_EVENT, listener)
  }
}

describe('SearchBar', () => {
  it('renders the label, the five attribute selects, and the search button', () => {
    render(<SearchBar />)
    expect(screen.getByRole('heading', { name: 'Search A Model' })).toBeInTheDocument()
    expect(screen.getByLabelText('Height')).toBeInTheDocument()
    expect(screen.getByLabelText('Bust')).toBeInTheDocument()
    expect(screen.getByLabelText('Weist')).toBeInTheDocument()
    expect(screen.getByLabelText('Hips')).toBeInTheDocument()
    expect(screen.getByLabelText('Eye')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
    expect(screen.getAllByRole('option', { name: 'Any' })).toHaveLength(5)
  })

  it('offers the height, bust, waist, hips, and eye options from the original', () => {
    render(<SearchBar />)
    const height = screen.getByLabelText('Height')
    for (const option of ['5.5', '5.6', '5.7', '5.8', '5.9', '6']) {
      expect(within(height).getByRole('option', { name: option })).toBeInTheDocument()
    }
    const bust = screen.getByLabelText('Bust')
    expect(within(bust).getByRole('option', { name: '90cm' })).toBeInTheDocument()
    expect(within(bust).getByRole('option', { name: '110cm' })).toBeInTheDocument()
    const eye = screen.getByLabelText('Eye')
    for (const option of ['Amber', 'Blue', 'Brown', 'Gray', 'Green', 'Black']) {
      expect(within(eye).getByRole('option', { name: option })).toBeInTheDocument()
    }
  })

  it('publishes the selected filters when the search button is pressed', async () => {
    const user = userEvent.setup()
    render(<SearchBar />)

    const events = await captureSearches(async () => {
      await user.selectOptions(screen.getByLabelText('Height'), '5.8')
      await user.selectOptions(screen.getByLabelText('Bust'), '85cm')
      await user.selectOptions(screen.getByLabelText('Eye'), 'Green')
      await user.click(screen.getByRole('button', { name: 'Search' }))
    })

    expect(events).toEqual([{ height: '5.8', bust: '85cm', waist: '', hips: '', eyes: 'Green' }])
  })

  it('publishes empty filters when nothing is selected', async () => {
    const user = userEvent.setup()
    render(<SearchBar />)

    const events = await captureSearches(async () => {
      await user.click(screen.getByRole('button', { name: 'Search' }))
    })

    expect(events).toEqual([{ height: '', bust: '', waist: '', hips: '', eyes: '' }])
  })
})
