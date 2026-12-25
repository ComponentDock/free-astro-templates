import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Appointment } from './Appointment'

describe('Appointment', () => {
  it('shows the appointment form fields', () => {
    render(<Appointment />)

    expect(screen.getByRole('form', { name: 'Appointment form' })).toBeInTheDocument()
    expect(screen.getByLabelText('Your Full Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Select Subject')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('offers every subject option', () => {
    render(<Appointment />)
    const select = screen.getByLabelText('Select Subject') as HTMLSelectElement

    expect(Array.from(select.options).map((option) => option.value)).toEqual([
      'Beauty Massage',
      'Facial Massage',
      'Skin Care',
      'Makeup',
      'Others',
    ])
  })

  it('shows a thank-you status after submitting the form', async () => {
    const user = userEvent.setup()
    render(<Appointment />)

    await user.type(screen.getByLabelText('Your Full Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email Address'), 'jane@example.com')
    await user.type(screen.getByLabelText('Message'), 'Booking a massage please.')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      /Thank you! Your appointment request has been sent/,
    )
    expect(screen.queryByRole('button', { name: 'Send Message' })).not.toBeInTheDocument()
  })
})
