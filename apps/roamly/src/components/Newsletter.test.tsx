import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Newsletter } from './Newsletter'

describe('Newsletter', () => {
  it('renders the email input and Subscribe button', () => {
    render(<Newsletter />)
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
  })

  it('shows an error for an invalid email and keeps the form', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByPlaceholderText('Enter your email'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.queryByText(/Thanks for subscribing/)).not.toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your email')).toHaveAttribute('aria-invalid', 'true')
  })

  it('clears the error while typing and replaces the form on a valid submit', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByPlaceholderText('Enter your email'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    await user.type(screen.getByPlaceholderText('Enter your email'), '!')
    expect(screen.queryByText('Please enter a valid email address.')).not.toBeInTheDocument()

    await user.clear(screen.getByPlaceholderText('Enter your email'))
    await user.type(screen.getByPlaceholderText('Enter your email'), 'traveler@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/Thanks for subscribing/)).toBeInTheDocument()
    expect(screen.queryByPlaceholderText('Enter your email')).not.toBeInTheDocument()
    expect(screen.queryByText('Please enter a valid email address.')).not.toBeInTheDocument()
  })
})
