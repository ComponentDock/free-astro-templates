import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DomainSearchForm from './DomainSearchForm'

describe('DomainSearchForm', () => {
  it('renders the labelled domain input and the search button', () => {
    render(<DomainSearchForm />)

    expect(screen.getByLabelText('Domain name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Find your domain name')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument()
  })

  it('submits the query without navigating and clears the input', async () => {
    const user = userEvent.setup()
    render(<DomainSearchForm />)

    const hrefBefore = window.location.href
    const input = screen.getByLabelText('Domain name')
    await user.type(input, 'my-awesome-site')
    expect(input).toHaveValue('my-awesome-site')

    await user.click(screen.getByRole('button', { name: /Search/i }))

    expect(input).toHaveValue('')
    expect(window.location.href).toBe(hrefBefore)
  })
})
