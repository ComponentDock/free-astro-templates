import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders the labelled email input and the subscribe button', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText(/Email address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subscribe/i })).toBeInTheDocument()
  })

  it('subscribes with the entered email, clears the input and does not navigate', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText(/Email address/i)
    await user.type(input, 'ada@example.com')
    expect(input).toHaveValue('ada@example.com')

    const hrefBefore = window.location.href
    await user.click(screen.getByRole('button', { name: /Subscribe/i }))

    expect(input).toHaveValue('')
    expect(window.location.href).toBe(hrefBefore)
  })
})
