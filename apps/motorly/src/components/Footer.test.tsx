import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('renders the booking section, contact number, link columns, and copyright', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: /Booking Repair/i })).toBeInTheDocument()
    expect(screen.getByText('123-4567-7890')).toBeInTheDocument()
    for (const column of ['Quick Link', 'News', 'My Office']) {
      expect(screen.getByRole('heading', { name: column })).toBeInTheDocument()
    }
    expect(screen.getByText(/© 2026 Motorly/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
    expect(screen.getAllByRole('link', { name: /Facebook|LinkedIn|Instagram|^X$/ })).toHaveLength(4)
  })

  it('blocks the appointment form until required fields are filled', async () => {
    const user = userEvent.setup()
    render(<Footer />)
    // Name only — the phone is still empty, so nothing may confirm.
    await user.type(screen.getByLabelText(/Your name/i), 'Jane Doe')
    await user.click(screen.getByRole('button', { name: /Book Appointment/i }))
    expect(screen.queryByText(/Booking confirmed/i)).not.toBeInTheDocument()
    // Name + phone — the date is still empty, so nothing may confirm.
    await user.type(screen.getByLabelText(/Phone number/i), '555-1234')
    await user.click(screen.getByRole('button', { name: /Book Appointment/i }))
    expect(screen.queryByText(/Booking confirmed/i)).not.toBeInTheDocument()
    // Nothing at all.
    fireEvent.click(screen.getByRole('button', { name: /Book Appointment/i }))
    expect(screen.queryByText(/Booking confirmed/i)).not.toBeInTheDocument()
  })

  it('shows a confirmation message after a valid appointment submit', async () => {
    const user = userEvent.setup()
    render(<Footer />)
    await user.type(screen.getByLabelText(/Your name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/Phone number/i), '555-1234')
    fireEvent.change(screen.getByLabelText(/Preferred date/i), {
      target: { value: '2026-09-01' },
    })
    await user.click(screen.getByRole('button', { name: /Book Appointment/i }))
    expect(screen.getByText(/Booking confirmed/i)).toBeInTheDocument()
    expect(screen.getByText(/Jane Doe/i)).toBeInTheDocument()
    // The form is replaced by the confirmation.
    expect(screen.queryByLabelText(/Preferred date/i)).not.toBeInTheDocument()
  })
})
