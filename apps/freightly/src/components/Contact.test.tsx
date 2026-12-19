import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Contact } from './Contact'

describe('Contact', () => {
  it('shows the four reference contact cards', () => {
    render(<Contact />)

    expect(screen.getByText('Contact Us')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: "Let's Discuss Your Shipping Needs" }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Phone' })).toBeInTheDocument()
    expect(screen.getByText('1-800-SWIFT-GO')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Email' })).toBeInTheDocument()
    expect(screen.getByText('hello@freightly.com')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Headquarters' })).toBeInTheDocument()
    expect(screen.getByText('1250 Logistics Way, Suite 500')).toBeInTheDocument()
    expect(screen.getByText('Chicago, IL 60601')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Business Hours' })).toBeInTheDocument()
    expect(screen.getByText('Monday–Friday')).toBeInTheDocument()
    expect(screen.getByText('8:00 AM – 6:00 PM CT')).toBeInTheDocument()
  })

  it('blocks submit with per-field errors when the form is empty', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.getAllByRole('alert')).toHaveLength(3)
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a message.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('clears the name error once a name is provided', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText('Name'), 'Jane Doe')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument()
    expect(screen.getAllByRole('alert')).toHaveLength(2)
  })

  it('shows a success message naming the visitor on a valid submit', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText('Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.type(screen.getByLabelText('Message'), 'I need a quote for three pallets.')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Message sent!')
    expect(status).toHaveTextContent(
      'Thank you, Jane Doe. A logistics specialist will get back to you shortly.',
    )
    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument()
  })
})
