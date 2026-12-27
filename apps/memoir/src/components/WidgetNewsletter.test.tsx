import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WidgetNewsletter } from './WidgetNewsletter'

describe('WidgetNewsletter', () => {
  it('renders the newsletter form with a labelled email input', () => {
    render(<WidgetNewsletter />)
    expect(screen.getByLabelText(/newsletter email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/email address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^Subscribe$/i })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows an error for an invalid email and does not subscribe', async () => {
    const user = userEvent.setup()
    render(<WidgetNewsletter />)
    await user.type(screen.getByLabelText(/newsletter email/i), 'not-an-email')
    await user.click(screen.getByRole('button', { name: /^Subscribe$/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows a success message for a valid email', async () => {
    const user = userEvent.setup()
    render(<WidgetNewsletter />)
    await user.type(screen.getByLabelText(/newsletter email/i), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: /^Subscribe$/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/thank you/i)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
