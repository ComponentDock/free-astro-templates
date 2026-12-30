import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NewsletterForm } from './NewsletterForm'
import { newsletterConfirmation, newsletterPlaceholder } from '../data'

describe('NewsletterForm island', () => {
  it('renders a labelled required email input and a submit button', () => {
    render(<NewsletterForm />)
    const input = screen.getByPlaceholderText(newsletterPlaceholder)
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('required')
    expect(screen.getByRole('button', { name: 'SUBSCRIBE' })).toHaveAttribute('type', 'submit')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByText(newsletterConfirmation)).not.toBeInTheDocument()
  })

  it('confirms on submit without reloading the page', () => {
    render(<NewsletterForm />)
    const input = screen.getByPlaceholderText(newsletterPlaceholder)
    const locationBefore = window.location.href
    fireEvent.change(input, { target: { value: 'reader@saffron.blog' } })
    fireEvent.submit(input.closest('form')!)

    expect(window.location.href).toBe(locationBefore)
    expect(screen.getByText(newsletterConfirmation)).toBeInTheDocument()
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.queryByPlaceholderText(newsletterPlaceholder)).not.toBeInTheDocument()
  })
})
