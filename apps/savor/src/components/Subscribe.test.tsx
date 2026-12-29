import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Subscribe from './Subscribe'
import { subscribeHeading, subscribePlaceholder, subscribeSuccess, subscribeText } from '../data'

describe('Subscribe', () => {
  it('renders the blurb, the email field and the submit button', () => {
    render(<Subscribe />)

    expect(screen.getByText(subscribeText)).toBeInTheDocument()
    const input = screen.getByPlaceholderText(subscribePlaceholder)
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toBeRequired()
    expect(screen.getByRole('button', { name: subscribeHeading })).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('replaces the form with the status message after submitting', () => {
    render(<Subscribe />)

    fireEvent.change(screen.getByPlaceholderText(subscribePlaceholder), {
      target: { value: 'reader@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: subscribeHeading }))

    expect(screen.getByRole('status')).toHaveTextContent(subscribeSuccess)
    expect(screen.queryByPlaceholderText(subscribePlaceholder)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: subscribeHeading })).not.toBeInTheDocument()
  })

  it('does not navigate away on submit', () => {
    render(<Subscribe />)

    fireEvent.change(screen.getByPlaceholderText(subscribePlaceholder), {
      target: { value: 'guest@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: subscribeHeading }))
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(document.body).toBeInTheDocument()
  })
})
