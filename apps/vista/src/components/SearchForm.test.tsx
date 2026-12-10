import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchForm from './SearchForm'

describe('SearchForm island', () => {
  it('renders a labelled search input and submit button', () => {
    render(<SearchForm />)
    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /search/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
  })

  it('lets the user type and submit without navigating away', async () => {
    const user = userEvent.setup()
    const { container } = render(<SearchForm />)

    const input = screen.getByRole('textbox', { name: /search/i })
    await user.type(input, 'lost page')

    const locationBefore = window.location.href
    fireEvent.submit(container.querySelector('form')!)

    expect(window.location.href).toBe(locationBefore)
    expect(screen.getByRole('textbox', { name: /search/i })).toHaveValue('lost page')
  })
})
