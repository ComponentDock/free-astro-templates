import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('ContactForm island', () => {
  it('renders every field, the company-size selector and the submit button', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Company size')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeInTheDocument()

    const select = screen.getByLabelText('Company size')
    expect(select).toHaveValue('1')
    expect(screen.getByRole('option', { name: '1' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: '2' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: '3+' })).toBeInTheDocument()
  })

  it('does not navigate, thanks the user by name, and resets the fields on submit', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    const name = screen.getByLabelText('Name')
    const email = screen.getByLabelText('Email')
    const message = screen.getByLabelText('Message')
    await user.type(name, 'Ada Lovelace')
    await user.type(email, 'ada@example.com')
    await user.selectOptions(screen.getByLabelText('Company size'), '3+')
    await user.type(message, 'Hello there')
    expect(name).toHaveValue('Ada Lovelace')

    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Thanks, Ada Lovelace — we will be in touch soon.',
    )
    expect(name).toHaveValue('')
    expect(email).toHaveValue('')
    expect(message).toHaveValue('')
    expect(screen.getByLabelText('Company size')).toHaveValue('1')
  })

  it('keeps the status message when the user submits again with a new name', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText('Name'), 'Grace Hopper')
    await user.type(screen.getByLabelText('Email'), 'grace@example.com')
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(screen.getByRole('status')).toHaveTextContent('Thanks, Grace Hopper')

    await user.type(screen.getByLabelText('Name'), 'Alan Turing')
    await user.type(screen.getByLabelText('Email'), 'alan@example.com')
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(screen.getByRole('status')).toHaveTextContent('Thanks, Alan Turing')
  })
})
