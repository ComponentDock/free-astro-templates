import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders the email input with a label and the send button', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText('Email address')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Email address')).toHaveAttribute('placeholder', 'Email address')
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'submit')
  })

  it('clears the input when the form is submitted', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'ada@example.com')
    expect(input).toHaveValue('ada@example.com')

    const href = window.location.href
    await user.click(screen.getByRole('button', { name: 'Send' }))

    expect(input).toHaveValue('')
    expect(window.location.href).toBe(href)
  })
})
