import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders the email field and the Send button', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
  })

  it('keeps the typed value when the form is submitted (submit prevented)', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText('Email address')

    await user.type(input, 'ada@example.com')
    // The reference wires preventDefault() on submit — no reload, value kept.
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(input).toHaveValue('ada@example.com')
  })
})
