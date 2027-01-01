import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'
import { emailError, emailPlaceholder, subscribeLabel, subscribeSuccess } from '../data'

describe('NewsletterForm', () => {
  it('renders the email input and the Subscribe button', () => {
    render(<NewsletterForm />)

    expect(screen.getByLabelText(emailPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
    expect(screen.queryByText(subscribeSuccess)).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email and a confirmation for a valid one', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)

    const input = screen.getByLabelText(emailPlaceholder)
    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('alert')).toHaveTextContent(emailError)

    await user.clear(input)
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('status')).toHaveTextContent(subscribeSuccess)
    // The form unmounts once subscribed.
    expect(screen.queryByLabelText(emailPlaceholder)).not.toBeInTheDocument()
  })
})
