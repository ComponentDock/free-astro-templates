import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Faq } from './Faq'

describe('Faq', () => {
  it('renders all eight questions collapsed on load', () => {
    render(<Faq />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Frequently Asked Questions',
    )

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(8)
    for (const button of buttons) {
      expect(button).toHaveAttribute('aria-expanded', 'false')
    }
    // No answers ship while everything is collapsed.
    expect(screen.queryByText(/commission-free on Tradewell/)).not.toBeInTheDocument()
    expect(screen.getByText('Is Tradewell really free?')).toBeInTheDocument()
    expect(screen.getByText('Do you have an API for automated trading?')).toBeInTheDocument()
  })

  it('opens one answer at a time and closes it again', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const [first, second] = screen.getAllByRole('button')

    await user.click(first!)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/commission-free on Tradewell/)).toBeInTheDocument()

    await user.click(second!)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText(/commission-free on Tradewell/)).not.toBeInTheDocument()
    expect(screen.getByText(/256-bit encryption/)).toBeInTheDocument()

    await user.click(second!)
    expect(second).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/256-bit encryption/)).not.toBeInTheDocument()
  })

  it('keeps each answer in its own labelled region', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getAllByRole('button')[0]!
    await user.click(first)
    // The answer paragraph sits under the question's h3 button.
    const answer = screen.getByText(/commission-free on Tradewell/)
    expect(answer.tagName).toBe('P')
    expect(answer).toHaveClass('border-t', 'border-gray-100')
    expect(first.closest('h3')).not.toBeNull()
  })
})
