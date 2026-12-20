import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { NewsletterForm } from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders the labelled email field and the Subscribe button', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your email')).toBeInTheDocument()
  })

  it('shows a confirmation after subscribing with an email', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    await user.type(screen.getByLabelText('Email address'), 'guest@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByText('Thank you for subscribing!')).toBeInTheDocument()
    expect(document.querySelector('form')).toBeNull()
  })

  it('does nothing when the form is submitted without an email', () => {
    render(<NewsletterForm />)
    fireEvent.submit(document.querySelector('form')!)
    expect(screen.queryByText('Thank you for subscribing!')).not.toBeInTheDocument()
  })
})
