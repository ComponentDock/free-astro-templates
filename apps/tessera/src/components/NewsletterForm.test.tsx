import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders a labelled email input and a subscribe button', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText(/Email address/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    // Idle state: no status message yet.
    expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/subscribed/i)).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email and keeps the input', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(/Email address/i)
    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    expect(screen.queryByText(/subscribed/i)).not.toBeInTheDocument()
    expect(input).toHaveValue('not-an-email')
  })

  it('shows a success message for a valid email', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(/Email address/i)
    await user.type(input, 'hello@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/subscribed/i)).toBeInTheDocument()
    expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument()
  })

  it('returns to idle when the input is edited', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(/Email address/i)
    await user.type(input, 'nope')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    await user.type(input, '@x.com')
    expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument()
  })
})
