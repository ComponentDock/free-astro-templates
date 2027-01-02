import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'
import { newsletterLabel, newsletterPlaceholder, newsletterThanks, subscribeLabel } from '../data'

describe('NewsletterForm', () => {
  it('renders the label, input and square subscribe button', () => {
    render(<NewsletterForm />)
    const input = screen.getByLabelText(newsletterLabel)
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('placeholder', newsletterPlaceholder)
    expect(input).toHaveAttribute('required')
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('replaces the form with a status confirmation after a valid submit', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(newsletterLabel)
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('status')).toHaveTextContent(newsletterThanks)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('does not confirm an invalid email', () => {
    const { container } = render(<NewsletterForm />)
    const input = screen.getByLabelText(newsletterLabel)
    fireEvent.change(input, { target: { value: 'not-an-email' } })
    // jsdom never dispatches submit for invalid forms, so fire the handler
    // directly to exercise the checkValidity() false branch.
    const form = container.querySelector('form')
    expect(form).not.toBeNull()
    fireEvent.submit(form!)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
