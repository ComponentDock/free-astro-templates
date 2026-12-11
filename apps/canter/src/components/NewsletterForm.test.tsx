import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('shows the email input and the subscribe button', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()
  })

  it('subscribes a newsletter email and clears the input', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'rider@example.com')
    expect(input).toHaveValue('rider@example.com')

    await user.click(screen.getByRole('button', { name: /Subscribe/ }))
    expect(input).toHaveValue('')
    expect(window.location.href).not.toMatch(/rider/)
  })
})
