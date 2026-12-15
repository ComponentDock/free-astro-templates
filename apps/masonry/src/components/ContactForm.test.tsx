import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ContactForm from './ContactForm'

describe('ContactForm', () => {
  it('renders the labelled fields and the submit button', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText('Your Name')).toHaveAttribute('placeholder', 'John Doe')
    expect(screen.getByLabelText('Your Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Your Message')).toHaveAttribute('rows', '5')
    expect(screen.getByRole('button', { name: 'Send Message' })).toHaveAttribute('type', 'submit')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('submits a valid message and clears the fields', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText('Your Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Your Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Your Message'), 'I need a design consult.')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.getByLabelText('Your Name')).toHaveValue('')
    expect(screen.getByLabelText('Your Email')).toHaveValue('')
    expect(screen.getByLabelText('Your Message')).toHaveValue('')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email and keeps the fields', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText('Your Name'), 'Ada')
    await user.type(screen.getByLabelText('Your Email'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i)
    expect(screen.getByLabelText('Your Name')).toHaveValue('Ada')
  })

  it('clears a previous error once a valid email is submitted', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText('Your Email'), 'nope')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await user.clear(screen.getByLabelText('Your Email'))
    await user.type(screen.getByLabelText('Your Email'), 'ada@example.com')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
