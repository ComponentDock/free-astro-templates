import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm island', () => {
  it('renders the email input and the submit button', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText('Newsletter email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument()
  })

  it('clears the input on submit without navigating away', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText('Newsletter email')

    await user.type(input, 'hello@takeoff.com')
    expect(input).toHaveValue('hello@takeoff.com')

    await user.click(screen.getByRole('button', { name: 'Sign Up' }))
    expect(input).toHaveValue('')
  })
})
