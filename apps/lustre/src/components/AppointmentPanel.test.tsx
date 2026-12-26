import { describe, expect, it } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AppointmentPanel from './AppointmentPanel'
import { BOOK_EVENT } from './events'

function openPanel() {
  act(() => {
    window.dispatchEvent(new CustomEvent(BOOK_EVENT))
  })
}

describe('AppointmentPanel', () => {
  it('renders nothing until the lustre:book event fires', () => {
    render(<AppointmentPanel />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    openPanel()
    expect(screen.getByRole('dialog', { name: 'Book an appointment' })).toBeInTheDocument()
  })

  it('shows the appointment form fields and submit button when open', () => {
    render(<AppointmentPanel />)
    openPanel()

    for (const label of ['Full Name', 'Email Address', 'Phone Number', 'Desired Date']) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    expect(screen.getByLabelText('Select Service')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send Request' })).toBeInTheDocument()
  })

  it('closes when the close control or the backdrop is clicked', async () => {
    const user = userEvent.setup()
    render(<AppointmentPanel />)
    openPanel()

    await user.click(screen.getByRole('button', { name: 'Close appointment panel' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    openPanel()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.click(screen.getByTestId('appointment-backdrop'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows a confirmation after the form is submitted', async () => {
    const user = userEvent.setup()
    render(<AppointmentPanel />)
    openPanel()

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email Address'), 'jane@example.com')
    await user.type(screen.getByLabelText('Phone Number'), '+1 234 567 890')
    fireEvent.change(screen.getByLabelText('Desired Date'), {
      target: { value: '2026-08-07' },
    })
    await user.selectOptions(screen.getByLabelText('Select Service'), 'Service 1')
    await user.click(screen.getByRole('button', { name: 'Send Request' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Thank you! Your appointment request has been sent.',
    )
  })

  it('resets the form state when reopened', async () => {
    const user = userEvent.setup()
    render(<AppointmentPanel />)
    openPanel()

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email Address'), 'jane@example.com')
    await user.type(screen.getByLabelText('Phone Number'), '+1 234 567 890')
    fireEvent.change(screen.getByLabelText('Desired Date'), {
      target: { value: '2026-08-07' },
    })
    await user.selectOptions(screen.getByLabelText('Select Service'), 'Service 1')
    await user.click(screen.getByRole('button', { name: 'Send Request' }))
    expect(screen.getByRole('status')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close appointment panel' }))
    openPanel()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send Request' })).toBeInTheDocument()
  })
})
