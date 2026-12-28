import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Newsletter from './Newsletter'
import {
  emailLabel,
  newsletterError,
  newsletterPlaceholder,
  newsletterSuccess,
  subscribeLabel,
} from '../data'

describe('Newsletter', () => {
  it('renders the email field and the subscribe button', () => {
    render(<Newsletter />)
    expect(screen.getByLabelText(emailLabel)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(newsletterPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('blocks an invalid email with an inline error and keeps the form mounted', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByLabelText(emailLabel), 'not-an-email')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.getByRole('alert')).toHaveTextContent(newsletterError)
    expect(screen.getByLabelText(emailLabel)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
  })

  it('blocks an empty submit too', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('alert')).toHaveTextContent(newsletterError)
  })

  it('confirms a valid subscribe and replaces the form with the status line', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByLabelText(emailLabel), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.getByRole('status')).toHaveTextContent(newsletterSuccess)
    expect(screen.queryByLabelText(emailLabel)).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
