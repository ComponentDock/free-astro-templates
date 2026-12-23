import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppointmentForm } from './AppointmentForm'

describe('AppointmentForm', () => {
  it('shows the four labelled fields, the alert slot and the Submit button', () => {
    render(<AppointmentForm />)

    for (const label of ['Your Name', 'Your E-mail', 'Service you need', 'Your Message']) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    expect(screen.getByLabelText('Your E-mail')).toHaveAttribute('type', 'email')
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('rejects a malformed email with an alert and keeps the form', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.type(screen.getByLabelText('Your E-mail'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Submit' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.')
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    // The typed value is untouched — the reference only resets on success.
    expect(screen.getByLabelText('Your E-mail')).toHaveValue('not-an-email')
  })

  it('confirms a valid submit and clears every field', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.type(screen.getByLabelText('Your Name'), 'Maria Parker')
    await user.type(screen.getByLabelText('Your E-mail'), 'maria@example.com')
    await user.type(screen.getByLabelText('Service you need'), 'Hair Dressing')
    await user.type(screen.getByLabelText('Your Message'), 'Saturday morning, please.')
    await user.click(screen.getByRole('button', { name: 'Submit' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Thanks! Your appointment request has been received.',
    )
    expect(screen.queryByRole('button', { name: 'Submit' })).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
