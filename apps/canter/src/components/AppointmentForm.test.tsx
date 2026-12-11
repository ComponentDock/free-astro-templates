import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AppointmentForm from './AppointmentForm'

describe('AppointmentForm', () => {
  it('shows the four labeled fields and a submit button', () => {
    render(<AppointmentForm />)

    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Service')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Book Appointment' })).toBeInTheDocument()
  })

  it('submits a valid appointment and clears the form', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.type(screen.getByLabelText('Name'), 'Jane Rider')
    await user.type(screen.getByLabelText('Phone'), '555-0100')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.selectOptions(screen.getByLabelText('Service'), 'Training')

    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText(/Thank you, Jane Rider/)).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
    expect(screen.getByLabelText('Email')).toHaveValue('')
    expect(screen.getByLabelText('Service')).toHaveValue('')
  })

  it('blocks submission and shows per-field errors for an invalid appointment', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText('Please enter your name')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid phone number')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
    expect(screen.getByText('Please choose a service')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('validates an invalid email address', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.type(screen.getByLabelText('Name'), 'Jane Rider')
    await user.type(screen.getByLabelText('Phone'), '555-0100')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.selectOptions(screen.getByLabelText('Service'), 'Training')

    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('clears a field error as soon as the user fixes the field', async () => {
    const user = userEvent.setup()
    render(<AppointmentForm />)

    await user.click(screen.getByRole('button', { name: 'Book Appointment' }))
    expect(screen.getByText('Please enter your name')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Name'), 'Jane Rider')
    expect(screen.queryByText('Please enter your name')).not.toBeInTheDocument()
  })
})
