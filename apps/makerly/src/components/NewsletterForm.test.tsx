import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm island', () => {
  it('renders the email field and the subscribe button', () => {
    render(<NewsletterForm />)

    expect(screen.getByRole('form', { name: 'Newsletter signup' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Email address')).toBeRequired()
    expect(screen.getByPlaceholderText('Email Address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
  })

  it('keeps the typed email in the controlled input', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'hi@example.com')
    expect(input).toHaveValue('hi@example.com')
  })

  it('prevents the form from submitting a page reload', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    await user.type(screen.getByLabelText('Email address'), 'hi@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))

    expect(screen.getByRole('form', { name: 'Newsletter signup' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toHaveValue('hi@example.com')
  })
})
