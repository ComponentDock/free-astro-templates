import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm island', () => {
  it('renders the labeled email input and the Free Trial button', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Free Trial' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument()
  })

  it('keeps the typed email while editing', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'pet@example.com')
    expect(input).toHaveValue('pet@example.com')
  })

  it('clears the input on submit without navigating', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'pet@example.com')
    await user.click(screen.getByRole('button', { name: 'Free Trial' }))

    expect(input).toHaveValue('')
  })
})
