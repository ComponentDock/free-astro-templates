import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BookingForm } from './BookingForm'

describe('BookingForm', () => {
  it('renders the three fields and the Book Appointment button', () => {
    render(<BookingForm />)

    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Book Appointment/ })).toBeInTheDocument()
  })

  it('shows per-field errors on an invalid submission', async () => {
    const user = userEvent.setup()
    render(<BookingForm />)

    await user.click(screen.getByRole('button', { name: /Book Appointment/ }))
    expect(screen.getByText('Name is required.')).toBeInTheDocument()
    expect(screen.getByText('A valid email address is required.')).toBeInTheDocument()
    expect(screen.getByText('A phone number is required.')).toBeInTheDocument()
    expect(screen.queryByText('Appointment requested!')).not.toBeInTheDocument()
  })

  it('submits a valid request and shows the success message', async () => {
    const user = userEvent.setup()
    render(<BookingForm />)

    await user.type(screen.getByLabelText('Name'), 'Jane Smith')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.type(screen.getByLabelText('Phone'), '(555) 123-4567')
    await user.click(screen.getByRole('button', { name: /Book Appointment/ }))

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByText('Appointment requested!')).toBeInTheDocument()
    expect(screen.getByText(/Thanks, Jane Smith!/)).toBeInTheDocument()
    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument()
  })
})
