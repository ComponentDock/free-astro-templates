import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'
import { newsletterErrorMessage, newsletterSuccessMessage } from '../data'

describe('NewsletterForm', () => {
  it('renders the email field and the square submit button', () => {
    render(<NewsletterForm />)
    expect(screen.getByRole('textbox', { name: /email address/i })).toHaveAttribute(
      'placeholder',
      'Enter email address',
    )
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('rejects an empty or malformed address with an inline error', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: /email address/i })

    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toHaveTextContent(newsletterErrorMessage)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toHaveTextContent(newsletterErrorMessage)
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('clears the error as soon as the user edits the field again', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: /email address/i })
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await user.type(input, 'a')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('replaces the form with a status message for a valid address', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    await user.type(screen.getByRole('textbox', { name: /email address/i }), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('status')).toHaveTextContent(newsletterSuccessMessage)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Subscribe' })).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
