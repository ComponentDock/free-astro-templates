import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders the required email field and the Subscribe button', () => {
    render(<NewsletterForm />)
    const input = screen.getByLabelText('Enter email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toBeRequired()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveTextContent('Send')
  })

  it('keeps the typed value when the form is submitted (submit prevented)', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText('Enter email address')

    await user.type(input, 'guest@example.com')
    // The reference wires preventDefault() on submit — no reload, value kept.
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(input).toHaveValue('guest@example.com')
  })
})
