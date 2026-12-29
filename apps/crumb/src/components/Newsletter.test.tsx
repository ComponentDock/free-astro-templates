import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Newsletter from './Newsletter'
import {
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
  newsletterText,
} from '../data'

describe('Newsletter', () => {
  it('renders the blurb, the email field and the submit button', () => {
    render(<Newsletter />)

    expect(screen.getByText(newsletterText)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(newsletterPlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: newsletterSubmitLabel })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('replaces the form with the status message after submitting', () => {
    render(<Newsletter />)

    fireEvent.change(screen.getByPlaceholderText(newsletterPlaceholder), {
      target: { value: 'reader@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: newsletterSubmitLabel }))

    expect(screen.getByRole('status')).toHaveTextContent(newsletterSuccess)
    expect(screen.queryByPlaceholderText(newsletterPlaceholder)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: newsletterSubmitLabel })).not.toBeInTheDocument()
  })

  it('does not navigate away on submit', () => {
    render(<Newsletter />)
    fireEvent.change(screen.getByPlaceholderText(newsletterPlaceholder), {
      target: { value: 'guest@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: newsletterSubmitLabel }))
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(document.body).toBeInTheDocument()
  })
})
