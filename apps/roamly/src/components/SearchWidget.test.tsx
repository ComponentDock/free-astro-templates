import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SearchWidget } from './SearchWidget'

describe('SearchWidget', () => {
  it('renders the search widget fields', () => {
    render(<SearchWidget />)
    expect(screen.getByLabelText('Destination')).toHaveAttribute('placeholder', 'Where to?')
    expect(screen.getByLabelText('Check In')).toHaveAttribute('type', 'date')
    expect(screen.getByLabelText('Check Out')).toHaveAttribute('type', 'date')
    expect(screen.getByLabelText('Travelers')).toHaveValue('1 Traveler')
    expect(screen.getByRole('button', { name: 'Search Tours' })).toBeInTheDocument()
  })

  it('shows an error when submitting without a destination', async () => {
    const user = userEvent.setup()
    render(<SearchWidget />)
    await user.click(screen.getByRole('button', { name: 'Search Tours' }))
    expect(screen.getByText('Please enter a destination')).toBeInTheDocument()
    expect(screen.getByLabelText('Destination')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByText(/perfect tours/)).not.toBeInTheDocument()
  })

  it('clears the error as the user types a destination', async () => {
    const user = userEvent.setup()
    render(<SearchWidget />)
    await user.click(screen.getByRole('button', { name: 'Search Tours' }))
    expect(screen.getByText('Please enter a destination')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Destination'), 'Bali')
    expect(screen.queryByText('Please enter a destination')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Destination')).toHaveAttribute('aria-invalid', 'false')
  })

  it('shows a success message when submitting with a destination', async () => {
    const user = userEvent.setup()
    render(<SearchWidget />)
    await user.type(screen.getByLabelText('Destination'), 'Bali')
    await user.click(screen.getByRole('button', { name: 'Search Tours' }))
    expect(screen.getByText(/perfect tours/)).toBeInTheDocument()
    expect(screen.queryByText('Please enter a destination')).not.toBeInTheDocument()
  })
})
