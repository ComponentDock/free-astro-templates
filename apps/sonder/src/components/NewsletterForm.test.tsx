import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import NewsletterForm from './NewsletterForm'
import {
  newsletterError,
  newsletterLabel,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
} from '../data'

describe('NewsletterForm', () => {
  it('renders a labelled email input and a Send submit button (novalidate)', () => {
    const { container } = render(<NewsletterForm />)
    expect(screen.getByLabelText(newsletterLabel)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: newsletterSubmitLabel })).toBeInTheDocument()
    expect(container.querySelector('form')).toHaveAttribute('novalidate')
  })

  it('shows a validation error for an invalid email and blocks submission', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    await user.type(screen.getByLabelText(newsletterLabel), 'not-an-email')
    await user.click(screen.getByRole('button', { name: newsletterSubmitLabel }))
    expect(screen.getByRole('alert')).toHaveTextContent(newsletterError)
    expect(screen.getByLabelText(newsletterLabel)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('clears the error while the user types again', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(newsletterLabel)
    await user.type(input, 'not-an-email')
    await user.click(screen.getByRole('button', { name: newsletterSubmitLabel }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await user.type(input, 'reader@example.com')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows a success state and resets the input for a valid email', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(newsletterLabel)
    expect(input).toHaveAttribute('placeholder', newsletterPlaceholder)
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: newsletterSubmitLabel }))
    expect(screen.getByRole('status')).toHaveTextContent(newsletterSuccess)
    expect(input).toHaveValue('')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('recovers from an error to the success state on a valid submit', async () => {
    const user = userEvent.setup()
    render(<NewsletterForm />)
    const input = screen.getByLabelText(newsletterLabel)
    await user.type(input, 'nope')
    await user.click(screen.getByRole('button', { name: newsletterSubmitLabel }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await user.clear(input)
    await user.type(input, 'reader@example.com')
    await user.click(screen.getByRole('button', { name: newsletterSubmitLabel }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(newsletterSuccess)
  })
})
