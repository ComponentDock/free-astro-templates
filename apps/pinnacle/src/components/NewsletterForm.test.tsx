import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewsletterForm from './NewsletterForm'

describe('NewsletterForm', () => {
  it('renders an email field and a subscribe button', () => {
    render(<NewsletterForm />)
    expect(screen.getByRole('textbox', { name: /email address/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /subscribe/i })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('subscribes an email and shows a confirmation', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    await user.type(screen.getByRole('textbox', { name: /email address/i }), 'a@b.com')
    await user.click(screen.getByRole('button', { name: /subscribe/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/Thanks for subscribing/i)
    expect(screen.queryByRole('textbox', { name: /email address/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /subscribe/i })).not.toBeInTheDocument()
  })
})
