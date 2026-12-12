import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

const questions = [
  'How to train your pet dog?',
  'How to manage your pets?',
  'What is the best grooming for your pets?',
  'What are those requirements for sitting pets?',
] as const

describe('FaqAccordion island', () => {
  it('lists the four questions as collapsed toggles with hidden answers', () => {
    render(<FaqAccordion />)

    for (const question of questions) {
      const toggle = screen.getByRole('button', { name: question })
      expect(toggle).toBeInTheDocument()
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
    }
    expect(screen.queryByText(/Start with short, positive sessions/)).not.toBeInTheDocument()
  })

  it('reveals the answer when a question is activated and hides it again', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: questions[0] })

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Start with short, positive sessions/)).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/Start with short, positive sessions/)).not.toBeInTheDocument()
  })

  it('is single-open: activating another question collapses the previous one', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: questions[0] })
    const second = screen.getByRole('button', { name: questions[1] })

    await user.click(first)
    await user.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText(/Start with short, positive sessions/)).not.toBeInTheDocument()
    expect(screen.getByText(/Keep a steady routine/)).toBeInTheDocument()
  })
})
