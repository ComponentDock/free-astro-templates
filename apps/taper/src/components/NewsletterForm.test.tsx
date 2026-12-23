import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('shows the required email field and the Subscribe button', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Enter email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toBeRequired()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveTextContent('Send')
  })

  it('swaps the form for the thank-you status on submit', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    await user.type(screen.getByLabelText('Enter email address'), 'barber@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))

    expect(screen.getByRole('status')).toHaveTextContent('Thank you for subscribing!')
    expect(screen.queryByLabelText('Enter email address')).not.toBeInTheDocument()
  })
})
