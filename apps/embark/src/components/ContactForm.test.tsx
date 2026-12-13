import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('ContactForm island', () => {
  it('renders the labelled fields and the submit button', () => {
    render(<ContactForm />)

    for (const label of ['First name', 'Last name', 'Email address', 'Message']) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    expect(screen.getByLabelText('Message').tagName).toBe('TEXTAREA')
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument()
  })

  it('submits the form without navigating', async () => {
    const errorSpy = vi.spyOn(console, 'error')
    const user = userEvent.setup()
    render(<ContactForm />)
    const href = window.location.href

    await user.type(screen.getByLabelText('First name'), 'Ada')
    await user.type(screen.getByLabelText('Last name'), 'Lovelace')
    await user.type(screen.getByLabelText('Email address'), 'ada@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello from Embark!')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    // The form is still there, the URL never changed, and jsdom never
    // reported an un-prevented navigation attempt.
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument()
    expect(screen.getByLabelText('First name')).toHaveValue('Ada')
    expect(window.location.href).toBe(href)
    expect(
      errorSpy.mock.calls.flat().some((argument) => String(argument).includes('Not implemented')),
    ).toBe(false)
    errorSpy.mockRestore()
  })
})
