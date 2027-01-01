import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'
import { emailPlaceholder, subscribeError, subscribeLabel, subscribeSuccess } from '../data'

describe('NewsletterForm', () => {
  it('renders the email field and the Subscribe Now submit button', () => {
    render(<NewsletterForm />)
    expect(screen.getByRole('textbox', { name: emailPlaceholder })).toBeInTheDocument()
    const button = screen.getByRole('button', { name: new RegExp(subscribeLabel) })
    expect(button).toHaveAttribute('type', 'submit')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows an error when an invalid email is submitted', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: emailPlaceholder })
    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: new RegExp(subscribeLabel) }))
    expect(screen.getByRole('alert')).toHaveTextContent(subscribeError)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows a confirmation when a valid email is submitted', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: emailPlaceholder })
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: new RegExp(subscribeLabel) }))
    expect(screen.getByRole('status')).toHaveTextContent(subscribeSuccess)
    expect(input).toHaveAttribute('aria-invalid', 'false') // reference: boolean prop always ships
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('flips an error back to success when a valid address replaces it', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByRole('textbox', { name: emailPlaceholder })
    await user.type(input, 'nope')
    await user.click(screen.getByRole('button', { name: new RegExp(subscribeLabel) }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await user.clear(input)
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: new RegExp(subscribeLabel) }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(subscribeSuccess)
  })
})
