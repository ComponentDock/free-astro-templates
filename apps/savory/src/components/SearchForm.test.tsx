import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchForm } from './SearchForm'

describe('SearchForm', () => {
  it('renders a search input with an accessible name and a submit button', () => {
    render(<SearchForm />)

    expect(screen.getByRole('searchbox', { name: 'Search' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Submit search' })).toBeInTheDocument()
    // The clear button only exists once something is typed.
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
  })

  it('submits the search form without navigating away', async () => {
    const user = userEvent.setup()
    render(<SearchForm />)

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'pasta')
    await user.click(screen.getByRole('button', { name: 'Submit search' }))

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('pasta')
  })

  it('clears the search box when the user clicks the clear button', async () => {
    const user = userEvent.setup()
    render(<SearchForm />)

    const input = screen.getByRole('searchbox', { name: 'Search' })
    await user.type(input, 'pasta')
    expect(input).toHaveValue('pasta')

    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(input).toHaveValue('')
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
  })
})
