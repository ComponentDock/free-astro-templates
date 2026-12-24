import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('shows the newsletter email field and the Subscribe button', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText('Your Email Address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subscribe/ })).toBeInTheDocument()
  })

  it('validates the newsletter email', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    await user.click(screen.getByRole('button', { name: /Subscribe/ }))
    expect(screen.getByText('A valid email address is required.')).toBeInTheDocument()
    expect(screen.queryByText('Thanks for subscribing!')).not.toBeInTheDocument()
  })

  it('subscribes with a valid email and shows a confirmation', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    await user.type(screen.getByLabelText('Your Email Address'), 'jane@example.com')
    await user.click(screen.getByRole('button', { name: /Subscribe/ }))

    expect(screen.getByText('Thanks for subscribing!')).toBeInTheDocument()
    expect(screen.queryByLabelText('Your Email Address')).not.toBeInTheDocument()
  })

  it('ships the untouched aria-invalid state', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText('Your Email Address')).toHaveAttribute('aria-invalid', 'false')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
