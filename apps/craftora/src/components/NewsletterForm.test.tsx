import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm island', () => {
  it('renders the newsletter email input and send button', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toBeRequired()
    expect(input).toHaveAttribute('placeholder', 'Enter Email')
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'Newsletter subscription' })).toBeInTheDocument()
  })

  it('does not navigate on submit', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'visitor@example.com')

    await user.click(screen.getByRole('button', { name: 'Send' }))

    // Still mounted — the submit handler prevented the reload/navigation.
    expect(screen.getByRole('form', { name: 'Newsletter subscription' })).toBeInTheDocument()
    expect(input).toHaveValue('visitor@example.com')
  })
})
