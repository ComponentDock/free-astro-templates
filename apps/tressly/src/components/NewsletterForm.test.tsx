import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('ships its untouched SSR state: the form, no error, no confirmation', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subscribe/i })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email address', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: /Subscribe/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i)
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
  })

  it('shows a success message and clears the form for a valid email', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    await user.type(screen.getByLabelText('Email address'), 'salon@example.com')
    await user.click(screen.getByRole('button', { name: /Subscribe/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/Thanks for subscribing/i)
    expect(screen.queryByLabelText('Email address')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
