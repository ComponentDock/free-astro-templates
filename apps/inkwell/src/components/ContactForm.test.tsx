import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('ContactForm island', () => {
  it('renders the form with all four fields', () => {
    render(<ContactForm />)
    expect(screen.getByPlaceholderText('First Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Last Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email Address')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your Message')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your Message').tagName).toBe('TEXTAREA')
    expect(screen.getByPlaceholderText('Your Message')).toHaveAttribute('rows', '5')
  })

  it('renders the submit button', () => {
    render(<ContactForm />)
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('has the accessible form landmark', () => {
    render(<ContactForm />)
    expect(screen.getByRole('form', { name: /contact form/i })).toBeInTheDocument()
  })

  it('has sr-only labels for screen readers', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText('First Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Last Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
  })

  it('allows filling every field', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByPlaceholderText('First Name'), 'Jane')
    await user.type(screen.getByPlaceholderText('Last Name'), 'Doe')
    await user.type(screen.getByPlaceholderText('Email Address'), 'jane@example.com')
    await user.type(screen.getByPlaceholderText('Your Message'), 'Hello there!')

    expect(screen.getByPlaceholderText('First Name')).toHaveValue('Jane')
    expect(screen.getByPlaceholderText('Last Name')).toHaveValue('Doe')
    expect(screen.getByPlaceholderText('Email Address')).toHaveValue('jane@example.com')
    expect(screen.getByPlaceholderText('Your Message')).toHaveValue('Hello there!')
  })

  it('prevents the default on submit and keeps the entered values', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByPlaceholderText('First Name'), 'Jane')
    await user.type(screen.getByPlaceholderText('Last Name'), 'Doe')
    await user.type(screen.getByPlaceholderText('Email Address'), 'jane@example.com')
    await user.type(screen.getByPlaceholderText('Your Message'), 'Test message')

    // React 19 delegates submit at the render root, so a document-level
    // listener runs after the island's handler and sees the prevented flag.
    let defaultPrevented = false
    const onSubmit = (event: Event) => {
      defaultPrevented = event.defaultPrevented
    }
    document.addEventListener('submit', onSubmit)

    await user.click(screen.getByRole('button', { name: /send message/i }))
    document.removeEventListener('submit', onSubmit)

    expect(defaultPrevented).toBe(true)
    expect(screen.getByPlaceholderText('First Name')).toHaveValue('Jane')
    expect(screen.getByPlaceholderText('Last Name')).toHaveValue('Doe')
    expect(screen.getByPlaceholderText('Email Address')).toHaveValue('jane@example.com')
    expect(screen.getByPlaceholderText('Your Message')).toHaveValue('Test message')
  })
})
