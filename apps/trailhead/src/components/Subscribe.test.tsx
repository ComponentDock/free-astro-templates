import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Subscribe from './Subscribe'
import {
  subscribeConfirmation,
  subscribeHeading,
  subscribeLabel,
  subscribePlaceholder,
  subscribeText,
} from '../data'

describe('Subscribe', () => {
  it('renders the blurb, the email field and the submit button', () => {
    render(<Subscribe />)

    expect(screen.getByText(subscribeText)).toBeInTheDocument()
    const input = screen.getByPlaceholderText(subscribePlaceholder)
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toBeRequired()
    expect(screen.getByLabelText(subscribePlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows the confirmation but keeps the form mounted after submitting', () => {
    render(<Subscribe />)

    fireEvent.change(screen.getByPlaceholderText(subscribePlaceholder), {
      target: { value: 'hiker@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: subscribeLabel }))

    expect(screen.getByRole('status')).toHaveTextContent(subscribeConfirmation)
    // the reference keeps the form in place under the confirmation
    expect(screen.getByPlaceholderText(subscribePlaceholder)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: subscribeLabel })).toBeInTheDocument()
  })

  it('does not navigate away on submit', () => {
    render(<Subscribe />)

    fireEvent.change(screen.getByPlaceholderText(subscribePlaceholder), {
      target: { value: 'guest@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(document.body).toBeInTheDocument()
  })

  it('keeps the confirmation after a second submit', () => {
    render(<Subscribe />)

    fireEvent.change(screen.getByPlaceholderText(subscribePlaceholder), {
      target: { value: 'twice@example.com' },
    })
    const button = screen.getByRole('button', { name: subscribeLabel })
    fireEvent.click(button)
    fireEvent.click(button)

    expect(screen.getAllByRole('status')).toHaveLength(1)
    expect(screen.getByRole('status')).toHaveTextContent(subscribeConfirmation)
    expect(subscribeHeading).toBe('Subscribe')
  })
})
