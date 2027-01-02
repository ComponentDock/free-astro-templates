import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewsletterForm } from './NewsletterForm'
import {
  newsletterEmailLabel,
  newsletterEmailPlaceholder,
  newsletterSendLabel,
  newsletterSuccess,
} from '../data'

describe('NewsletterForm', () => {
  it('renders the email input and the Send button', () => {
    render(<NewsletterForm />)
    expect(screen.getByRole('textbox', { name: newsletterEmailLabel })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(newsletterEmailPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: newsletterSendLabel })).toBeInTheDocument()
  })

  it('swaps to a success message on submit', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByRole('textbox', { name: newsletterEmailLabel })
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: newsletterSendLabel }))

    expect(screen.getByRole('status')).toHaveTextContent(newsletterSuccess)
    expect(screen.queryByRole('textbox', { name: newsletterEmailLabel })).not.toBeInTheDocument()
  })
})
