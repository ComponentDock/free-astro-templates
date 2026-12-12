import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm island', () => {
  it('renders the newsletter email input and subscribe button', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toBeRequired()
    expect(input).toHaveAttribute('placeholder', 'Email address')
    expect(screen.getByRole('button', { name: 'Subscribe to the newsletter' })).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'Newsletter subscription' })).toBeInTheDocument()
  })

  it('does not navigate on submit and clears the controlled input', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'visitor@example.com')
    expect(input).toHaveValue('visitor@example.com')

    await user.click(screen.getByRole('button', { name: 'Subscribe to the newsletter' }))

    // Still mounted (no reload / navigation), input reset.
    expect(screen.getByRole('form', { name: 'Newsletter subscription' })).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('updates the controlled input as the visitor types', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'a@b.c')
    expect(input).toHaveValue('a@b.c')
  })
})
