import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { Booking } from './Booking'

beforeEach(() => {
  window.localStorage.clear()
})

describe('Booking', () => {
  it('renders every field from the spec and the submit button', () => {
    render(<Booking />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Book Your Appointment' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toBeInTheDocument()
    expect(screen.getByLabelText(/Department/)).toBeInTheDocument()
    expect(screen.getByLabelText('Preferred Date')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Book Appointment' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Select a department' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Cardiology' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'Your information is encrypted and never shared. Cura is fully HIPAA-compliant.',
      ),
    ).toBeInTheDocument()
  })

  it('shows per-field errors and does not submit when required fields are missing', async () => {
    const user = userEvent.setup()
    render(<Booking />)

    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText('Please enter your full name')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
    expect(screen.getByText('Please choose a department')).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/Email/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/Department/)).toHaveAttribute('aria-invalid', 'true')
    // The success panel never appeared.
    expect(screen.queryByText('Appointment Request Received')).toBeNull()
    // The form is still there (nothing was submitted).
    expect(screen.getByRole('button', { name: 'Book Appointment' })).toBeInTheDocument()
  })

  it('rejects a malformed email even with the other fields filled', async () => {
    const user = userEvent.setup()
    render(<Booking />)

    await user.type(screen.getByLabelText(/Full Name/), 'Ada Lovelace')
    await user.type(screen.getByLabelText(/Email/), 'not-an-email')
    await user.selectOptions(screen.getByLabelText(/Department/), 'Cardiology')
    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
    expect(screen.queryByText('Appointment Request Received')).toBeNull()
  })

  it('clears a field error as soon as the field is edited', async () => {
    const user = userEvent.setup()
    render(<Booking />)

    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))
    expect(screen.getByText('Please enter your full name')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/Full Name/), 'A')
    expect(screen.queryByText('Please enter your full name')).toBeNull()
  })

  it('submits a valid booking and shows the success panel', async () => {
    const user = userEvent.setup()
    render(<Booking />)

    await user.type(screen.getByLabelText(/Full Name/), 'Ada Lovelace')
    await user.type(screen.getByLabelText(/Email/), 'ada@example.com')
    await user.type(screen.getByLabelText('Phone'), '555-0100')
    await user.selectOptions(screen.getByLabelText(/Department/), 'Cardiology')
    await user.type(screen.getByLabelText('Preferred Date'), '2026-12-24')
    await user.type(screen.getByLabelText('Message'), 'Annual checkup please.')
    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText('Appointment Request Received')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Thanks, Ada Lovelace! Our team will confirm your appointment within 24 hours.',
      ),
    ).toBeInTheDocument()
    // The form is replaced by the confirmation.
    expect(screen.queryByRole('button', { name: 'Book Appointment' })).toBeNull()
  })
})
