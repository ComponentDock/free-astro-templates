import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('ContactForm island', () => {
  it('renders the four labeled fields and the submit button', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText('Your Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Your Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Subject')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument()
  })

  it('submits without a page reload and clears the fields', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    const name = screen.getByLabelText('Your Name')
    const email = screen.getByLabelText('Your Email')
    const subject = screen.getByLabelText('Subject')
    const message = screen.getByLabelText('Message')

    await user.type(name, 'Jane Farmer')
    await user.type(email, 'jane@example.com')
    await user.type(subject, 'Order')
    await user.type(message, 'Hello there')

    expect(name).toHaveValue('Jane Farmer')

    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(name).toHaveValue('')
    expect(email).toHaveValue('')
    expect(subject).toHaveValue('')
    expect(message).toHaveValue('')
  })
})
