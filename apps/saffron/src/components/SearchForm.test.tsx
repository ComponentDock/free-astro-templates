import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SearchForm } from './SearchForm'

describe('SearchForm island', () => {
  it('renders a labelled search input and submit button', () => {
    render(<SearchForm />)
    expect(screen.getByRole('search')).toBeInTheDocument()
    const input = screen.getByRole('searchbox', { name: 'Search articles' })
    expect(input).toHaveAttribute('type', 'search')
    expect(input).toHaveAttribute('placeholder', 'Search')
    expect(screen.getByRole('button', { name: 'Search articles' })).toHaveAttribute(
      'type',
      'submit',
    )
  })

  it('lets the user type and submit without navigating away', async () => {
    const user = userEvent.setup()
    const { container } = render(<SearchForm />)

    const input = screen.getByRole('searchbox', { name: 'Search articles' })
    await user.type(input, 'winter markets')

    const locationBefore = window.location.href
    fireEvent.submit(container.querySelector('form')!)

    expect(window.location.href).toBe(locationBefore)
    expect(screen.getByRole('searchbox', { name: 'Search articles' })).toHaveValue('winter markets')
  })
})
