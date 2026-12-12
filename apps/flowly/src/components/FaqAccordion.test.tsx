import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

const questions = [
  'How do I get started with Flowly?',
  'Is there a free trial available?',
  'Can I switch between plans?',
  'Is my data secure?',
  'What payment methods do you accept?',
  'How can I contact support?',
]

describe('FaqAccordion island', () => {
  it('renders all six questions collapsed', () => {
    render(<FaqAccordion />)

    for (const question of questions) {
      const button = screen.getByRole('button', { name: question })
      expect(button).toHaveAttribute('aria-expanded', 'false')
    }
    expect(screen.getByText(/Sign up for a free account/)).not.toBeVisible()
  })

  it('expands a question on click and collapses it again', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const button = screen.getByRole('button', { name: 'How do I get started with Flowly?' })
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Sign up for a free account/)).toBeVisible()

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(/Sign up for a free account/)).not.toBeVisible()
  })

  it('keeps the accordion single-open: opening another question collapses the first', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: 'How do I get started with Flowly?' })
    const second = screen.getByRole('button', { name: 'Is there a free trial available?' })

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')

    await user.click(second)
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(/Sign up for a free account/)).not.toBeVisible()
    expect(screen.getByText(/14-day free trial/)).toBeVisible()
  })
})
