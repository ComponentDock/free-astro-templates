import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

const questions = [
  'Is Tandem really free to use?',
  'Can I customize the design?',
  'Does Tandem support my app platform?',
] as const

describe('FaqAccordion island', () => {
  it('lists the three questions as collapsed toggles', () => {
    render(<FaqAccordion />)

    for (const question of questions) {
      const toggle = screen.getByRole('button', { name: question })
      expect(toggle).toBeInTheDocument()
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(toggle).toHaveAttribute('aria-controls', `faq-answer-${questions.indexOf(question)}`)
    }
    expect(screen.queryByText(/completely free to use/)).not.toBeInTheDocument()
  })

  it('reveals the answer when a question is activated and hides it again', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: questions[0] })

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/completely free to use/)).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/completely free to use/)).not.toBeInTheDocument()
  })

  it('keeps one question open at a time', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: questions[0] })
    const second = screen.getByRole('button', { name: questions[1] })

    await user.click(first)
    await user.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText(/completely free to use/)).not.toBeInTheDocument()
    expect(screen.getByText(/every section, color, and layout block/)).toBeInTheDocument()
  })
})
