import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('confirms a valid subscription', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: 'Email Address' })
    expect(input).toHaveAttribute('aria-invalid', 'false')
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('status')).toHaveTextContent('Thanks for subscribing!')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: 'Email Address' })
    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('recovers from an error when a valid address is submitted', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: 'Email Address' })
    await user.type(input, 'nope')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await user.clear(input)
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('status')).toHaveTextContent('Thanks for subscribing!')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('starts idle with no status or alert', () => {
    render(<NewsletterForm />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
