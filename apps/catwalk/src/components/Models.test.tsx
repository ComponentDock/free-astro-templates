import { describe, expect, it } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Models from './Models'
import SearchBar from './SearchBar'
import { EMPTY_FILTERS, SEARCH_EVENT, type ModelFilters } from '../data/models'

function publishFilters(detail: ModelFilters) {
  act(() => {
    window.dispatchEvent(new CustomEvent<ModelFilters>(SEARCH_EVENT, { detail }))
  })
}

const names = [
  'Patricia Becket',
  'Emily Stewart',
  'Sofia Scott',
  'Chloe Johnson',
  'Victoria Henderson',
  'Ella Turner',
]

describe('Models', () => {
  it('renders the Popular Model heading and all six model cards with stats', () => {
    render(<Models />)
    expect(screen.getByRole('heading', { name: 'Popular Model' })).toBeInTheDocument()
    for (const name of names) {
      const heading = screen.getByRole('heading', { name })
      expect(heading).toBeInTheDocument()
      const article = heading.closest('article')!
      expect(article).toHaveTextContent('Age:')
      expect(article).toHaveTextContent('Height:')
      expect(article).toHaveTextContent('Bust:')
      expect(article).toHaveTextContent('Waist:')
      expect(article).toHaveTextContent('Hips:')
      expect(article).toHaveTextContent('Shoes:')
      expect(article).toHaveTextContent('Eyes:')
    }
    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('filters the grid to models matching the published height', () => {
    render(<Models />)
    publishFilters({ ...EMPTY_FILTERS, height: '5.8' })

    expect(screen.getByRole('heading', { name: 'Emily Stewart' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Patricia Becket' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })

  it('combines published filters with AND semantics', () => {
    render(<Models />)
    publishFilters({ ...EMPTY_FILTERS, height: '5.9', eyes: 'Gray' })

    expect(screen.getByRole('heading', { name: 'Chloe Johnson' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Patricia Becket' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Emily Stewart' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })

  it('shows the status message when no model matches', () => {
    render(<Models />)
    publishFilters({ ...EMPTY_FILTERS, height: '5.5' })

    expect(screen.getByRole('status')).toHaveTextContent('No models match your search.')
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('restores the full roster when an empty search is published', () => {
    render(<Models />)
    publishFilters({ ...EMPTY_FILTERS, height: '5.8' })
    publishFilters(EMPTY_FILTERS)

    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('filters the grid end-to-end when a search is submitted', async () => {
    const user = userEvent.setup()
    render(
      <>
        <SearchBar />
        <Models />
      </>,
    )

    expect(screen.getByRole('heading', { name: 'Patricia Becket' })).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Height'), '5.8')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(screen.getByRole('heading', { name: 'Emily Stewart' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Patricia Becket' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })
})
