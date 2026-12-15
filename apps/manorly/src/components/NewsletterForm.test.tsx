import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders the labelled email input and the submit button', () => {
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('placeholder', 'Email address')
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveAttribute('type', 'submit')
    // Idle: no status messages ship.
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('asks for an address before confirming the newsletter', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter your email address.')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    await user.type(screen.getByLabelText('Email address'), '  buyer@manorly.com  ')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('status')).toHaveTextContent(
      'Thanks — buyer@manorly.com is subscribed to Manorly news.',
    )
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
