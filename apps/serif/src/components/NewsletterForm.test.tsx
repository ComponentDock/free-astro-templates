import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'
import {
  emailPlaceholder,
  footerEmailPlaceholder,
  footerSubscribeLabel,
  subscribeLabel,
  subscribeSuccess,
} from '../data'

describe('NewsletterForm', () => {
  it('renders the sidebar variant with the email input and SUBSCRIBE button', () => {
    render(<NewsletterForm variant="sidebar" />)

    expect(screen.getByPlaceholderText(emailPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
    expect(screen.queryByText(subscribeSuccess)).not.toBeInTheDocument()
  })

  it('shows a success message instead of the form after subscribing (sidebar)', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm variant="sidebar" />)

    await user.type(screen.getByPlaceholderText(emailPlaceholder), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.getByText(subscribeSuccess)).toBeInTheDocument()
    expect(screen.queryByPlaceholderText(emailPlaceholder)).not.toBeInTheDocument()
  })

  it('renders the footer variant with its own placeholder and arrow submit', () => {
    render(<NewsletterForm variant="footer" />)

    expect(screen.getByPlaceholderText(footerEmailPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: footerSubscribeLabel })).toBeInTheDocument()
    expect(screen.queryByText(subscribeSuccess)).not.toBeInTheDocument()
  })

  it('shows a success message instead of the form after subscribing (footer)', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm variant="footer" />)

    await user.type(screen.getByPlaceholderText(footerEmailPlaceholder), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: footerSubscribeLabel }))

    expect(screen.getByText(subscribeSuccess)).toBeInTheDocument()
    expect(screen.queryByPlaceholderText(footerEmailPlaceholder)).not.toBeInTheDocument()
  })
})
