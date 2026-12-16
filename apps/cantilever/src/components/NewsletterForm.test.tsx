import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders a labelled email input and a subscribe button', () => {
    render(<NewsletterForm />)
    expect(screen.getByLabelText(/Email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email address/i)).toBeRequired()
    expect(screen.getByPlaceholderText('Enter email address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /subscribe/i })).toBeInTheDocument()
  })

  it('submits without a page reload and clears the input', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(/Email address/i)
    await user.type(input, 'hello@example.com')
    await user.click(screen.getByRole('button', { name: /subscribe/i }))
    expect(input).toHaveValue('')
    expect(input).toBeInTheDocument()
  })
})
