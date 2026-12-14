import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('ContactForm', () => {
  it('renders all five fields and the submit button', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText('First Name')).toHaveAttribute('type', 'text')
    expect(screen.getByLabelText('Last Name')).toHaveAttribute('type', 'text')
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Subject')).toHaveAttribute('type', 'text')
    expect(screen.getByLabelText('Message')).toHaveAttribute('rows', '5')
    expect(screen.getByRole('button', { name: 'Send Message' })).toHaveAttribute('type', 'submit')
  })

  it('resets every field after a valid submission without navigating', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText('First Name'), 'Ada')
    await user.type(screen.getByLabelText('Last Name'), 'Lovelace')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Subject'), 'Hello')
    await user.type(screen.getByLabelText('Message'), 'Hi there')

    const href = window.location.href
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(screen.getByLabelText('First Name')).toHaveValue('')
    expect(screen.getByLabelText('Last Name')).toHaveValue('')
    expect(screen.getByLabelText('Email')).toHaveValue('')
    expect(screen.getByLabelText('Subject')).toHaveValue('')
    expect(screen.getByLabelText('Message')).toHaveValue('')
    expect(window.location.href).toBe(href)
  })
})
