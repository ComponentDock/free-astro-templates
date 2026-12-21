import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Contact } from './Contact'

describe('Contact', () => {
  it('renders the form fields, the submit button and the four detail cards', () => {
    render(<Contact />)

    expect(screen.getByRole('heading', { level: 2, name: 'Contact Us' })).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toBeInTheDocument()
    expect(screen.getByLabelText(/Message/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Send Message/ })).toBeInTheDocument()

    expect(screen.getByText('Call Us')).toBeInTheDocument()
    expect(screen.getByText('Email Us')).toBeInTheDocument()
    expect(screen.getByText('Visit Us')).toBeInTheDocument()
    expect(screen.getByText('Opening Hours')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '(555) 123-4567' })).toHaveAttribute(
      'href',
      'tel:+155****4567',
    )
    expect(screen.getByRole('link', { name: 'hello@curacare.example' })).toHaveAttribute(
      'href',
      'mailto:hello@curacare.example',
    )
    expect(screen.getByText('123 Wellness Avenue, Springfield')).toBeInTheDocument()
  })

  it('shows per-field errors and does not submit when required fields are missing', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(screen.getByText('Please enter your full name')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
    expect(screen.getByText('Please write a message of at least 10 characters')).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByText('Message Sent')).toBeNull()
    expect(screen.getByRole('button', { name: /Send Message/ })).toBeInTheDocument()
  })

  it('rejects a message shorter than ten characters', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText(/Full Name/), 'Ada Lovelace')
    await user.type(screen.getByLabelText(/Email/), 'ada@example.com')
    await user.type(screen.getByLabelText(/Message/), 'Hi there')
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(screen.getByText('Please write a message of at least 10 characters')).toBeInTheDocument()
    expect(screen.queryByText('Message Sent')).toBeNull()
  })

  it('clears a field error as soon as the field is edited', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: /Send Message/ }))
    expect(screen.getByText('Please enter your full name')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/Full Name/), 'A')
    expect(screen.queryByText('Please enter your full name')).toBeNull()
  })

  it('submits a valid message and shows the success panel', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText(/Full Name/), 'Ada Lovelace')
    await user.type(screen.getByLabelText(/Email/), 'ada@example.com')
    await user.type(screen.getByLabelText('Phone'), '555-0100')
    await user.type(screen.getByLabelText(/Message/), 'I would like a cardiology second opinion.')
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(screen.getByText('Message Sent')).toBeInTheDocument()
    expect(
      screen.getByText('Thanks, Ada Lovelace! We will get back to you within one business day.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Send Message/ })).toBeNull()
  })
})
