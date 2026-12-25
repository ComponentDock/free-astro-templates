import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BookingForm } from './BookingForm'

describe('BookingForm', () => {
  it('shows the booking form fields and the submit button', () => {
    render(<BookingForm />)

    expect(screen.getByRole('form', { name: 'Booking form' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Get a quote' })).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Number phone')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Choose services')).toBeInTheDocument()
    expect(screen.getByLabelText('Your message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Book services' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('offers every service option', () => {
    render(<BookingForm />)
    const select = screen.getByLabelText('Choose services') as HTMLSelectElement

    expect(Array.from(select.options).map((option) => option.value)).toEqual([
      '',
      'Beauty',
      'Wedding makeup',
      'Event makeup',
      'Creative Makeup',
    ])
    expect(select.options[0]).toBeDisabled()
  })

  it('shows a thank-you status after submitting the form', async () => {
    const user = userEvent.setup()
    render(<BookingForm />)

    await user.type(screen.getByLabelText('Name'), 'Rachel Doe')
    await user.type(screen.getByLabelText('Number phone'), '+1 555-0100')
    await user.type(screen.getByLabelText('Email'), 'rachel@example.com')
    await user.selectOptions(screen.getByLabelText('Choose services'), 'Wedding makeup')
    await user.click(screen.getByRole('button', { name: 'Book services' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      /Thank you! Your booking request has been received/,
    )
    expect(screen.queryByRole('button', { name: 'Book services' })).not.toBeInTheDocument()
  })
})
