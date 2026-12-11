import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm island', () => {
  it('renders the email input and the Subscribe button', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subscribe/ })).toBeInTheDocument()
  })

  it('subscribes with the entered email and clears the input', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'friend@example.com')
    expect(input).toHaveValue('friend@example.com')

    await user.click(screen.getByRole('button', { name: /Subscribe/ }))

    expect(input).toHaveValue('')
  })
})
