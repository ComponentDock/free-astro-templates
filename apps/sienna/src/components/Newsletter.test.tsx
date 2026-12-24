import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Newsletter } from './Newsletter'

describe('Newsletter', () => {
  it('shows the email label, input and subscribe button in its initial state', () => {
    render(<Newsletter />)

    expect(screen.getByLabelText('Your Email Address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subscribe/ })).toBeInTheDocument()
    expect(screen.queryByText('Thanks for subscribing!')).not.toBeInTheDocument()
  })

  it('validates the newsletter email', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)

    await user.click(screen.getByRole('button', { name: /Subscribe/ }))

    expect(screen.getByText('A valid email address is required.')).toBeInTheDocument()
    expect(screen.getByLabelText('Your Email Address')).toHaveAttribute('aria-invalid', 'true')
  })

  it('subscribes with a valid email and shows a confirmation', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)

    await user.type(screen.getByLabelText('Your Email Address'), 'jane@example.com')
    await user.click(screen.getByRole('button', { name: /Subscribe/ }))

    expect(screen.getByText('Thanks for subscribing!')).toBeInTheDocument()
    expect(screen.queryByLabelText('Your Email Address')).not.toBeInTheDocument()
  })
})
