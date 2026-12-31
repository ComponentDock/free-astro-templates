import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  contactEmailLabel,
  contactInvalidMessage,
  contactMessageLabel,
  contactMessagePlaceholder,
  contactNameLabel,
  contactNamePlaceholder,
  contactSubmitLabel,
  contactSuccessMessage,
} from '../data'
import { ContactForm } from './ContactForm'

describe('ContactForm', () => {
  it('renders the three labelled fields and the submit button', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText(contactNameLabel)).toBeInTheDocument()
    expect(screen.getByLabelText(contactEmailLabel)).toBeInTheDocument()
    expect(screen.getByLabelText(contactMessageLabel)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(contactNamePlaceholder)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(contactMessagePlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: contactSubmitLabel })).toBeInTheDocument()
    const form = screen.getByRole('button', { name: contactSubmitLabel }).closest('form')
    expect(form).not.toBeNull()
    expect(form).toHaveAttribute('novalidate', '')
  })

  it('blocks submission and shows an error for empty input', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.click(screen.getByRole('button', { name: contactSubmitLabel }))

    expect(screen.getByRole('alert')).toHaveTextContent(contactInvalidMessage)
    expect(screen.queryByText(contactSuccessMessage)).not.toBeInTheDocument()
  })

  it('shows an error when the email is malformed', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(contactNameLabel), 'Jane Doe')
    await user.type(screen.getByLabelText(contactEmailLabel), 'not-an-email')
    await user.type(screen.getByLabelText(contactMessageLabel), 'Hello there!')
    await user.click(screen.getByRole('button', { name: contactSubmitLabel }))

    expect(screen.getByRole('alert')).toHaveTextContent(contactInvalidMessage)
  })

  it('shows an error when the message is empty', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(contactNameLabel), 'Jane Doe')
    await user.type(screen.getByLabelText(contactEmailLabel), 'jane@example.com')
    await user.click(screen.getByRole('button', { name: contactSubmitLabel }))

    expect(screen.getByRole('alert')).toHaveTextContent(contactInvalidMessage)
  })

  it('shows a success state after a valid submission and unmounts the form', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(contactNameLabel), 'Jane Doe')
    await user.type(screen.getByLabelText(contactEmailLabel), 'jane@example.com')
    await user.type(screen.getByLabelText(contactMessageLabel), 'Hello there!')
    await user.click(screen.getByRole('button', { name: contactSubmitLabel }))

    expect(screen.getByRole('status')).toHaveTextContent(contactSuccessMessage)
    expect(screen.queryByLabelText(contactNameLabel)).not.toBeInTheDocument()
  })

  it('clears a previous error after a corrected submission', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.click(screen.getByRole('button', { name: contactSubmitLabel }))
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await user.type(screen.getByLabelText(contactNameLabel), 'Jane Doe')
    await user.type(screen.getByLabelText(contactEmailLabel), 'jane@example.com')
    await user.type(screen.getByLabelText(contactMessageLabel), 'Hello there!')
    await user.click(screen.getByRole('button', { name: contactSubmitLabel }))

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(contactSuccessMessage)
  })
})
