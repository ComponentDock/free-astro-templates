import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AppointmentForm from './AppointmentForm'

describe('AppointmentForm island', () => {
  it('renders the four labeled fields and the submit button', () => {
    render(<AppointmentForm />)

    expect(screen.getByLabelText('Your Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Pet Type')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Book Consultation/i })).toBeInTheDocument()
  })

  it('shows errors for an empty submission and does not book', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.click(screen.getByRole('button', { name: /Book Consultation/i }))

    const alerts = screen.getAllByRole('alert')
    expect(alerts.length).toBeGreaterThanOrEqual(1)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email address', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.type(screen.getByLabelText('Your Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email Address'), 'not-an-email')
    await user.type(screen.getByLabelText('Message'), 'I would like a home visit.')
    await user.click(screen.getByRole('button', { name: /Book Consultation/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i)
  })

  it('books a consultation with valid details and shows a success message', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.type(screen.getByLabelText('Your Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email Address'), 'ada@example.com')
    await user.selectOptions(screen.getByLabelText('Pet Type'), 'Cat')
    await user.type(screen.getByLabelText('Message'), 'I would like a home visit.')
    await user.click(screen.getByRole('button', { name: /Book Consultation/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/request received/i)
    expect(screen.queryByLabelText('Your Name')).not.toBeInTheDocument()
  })
})
