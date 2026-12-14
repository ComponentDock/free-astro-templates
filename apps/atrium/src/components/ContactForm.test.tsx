import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ContactForm from './ContactForm'

describe('ContactForm', () => {
  it('renders the form fields and the submit button', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText('Your Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Subject')).toHaveAttribute('type', 'text')
    expect(screen.getByLabelText('Message')).toHaveAttribute('rows', '5')
    expect(screen.getByRole('button', { name: 'Send Us' })).toHaveAttribute('type', 'submit')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('replaces the form with a status message after submitting', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText('Your Email'), 'hello@example.com')
    await user.type(screen.getByLabelText('Subject'), 'New office')
    await user.type(screen.getByLabelText('Message'), 'We need a redesign.')
    await user.click(screen.getByRole('button', { name: 'Send Us' }))

    expect(screen.getByRole('status')).toHaveTextContent(/your message has been sent/i)
    expect(screen.queryByLabelText('Your Email')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Send Us' })).not.toBeInTheDocument()
  })
})
