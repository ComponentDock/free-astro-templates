import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

const questions = [
  'Lorem ipsum dolor sit amet',
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, voluptas.',
  'Lorem ipsum dolor sit, amet consectetur adipisicing elit.',
  'consectetur, adipisicing elit?',
] as const

describe('FaqAccordion island', () => {
  it('lists the four questions as collapsed toggles', () => {
    render(<FaqAccordion />)

    for (const question of questions) {
      const toggle = screen.getByRole('button', { name: question })
      expect(toggle).toBeInTheDocument()
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
    }
    expect(screen.queryByText(/Separated they live in Bookmarksgrove\./)).not.toBeInTheDocument()
  })

  it('reveals the answer when a question is activated and hides it again', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: questions[0] })

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Separated they live in Bookmarksgrove\./)).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/Separated they live in Bookmarksgrove\./)).not.toBeInTheDocument()
  })

  it('keeps questions independent: opening one does not collapse another', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: questions[0] })
    const second = screen.getByRole('button', { name: questions[1] })

    await user.click(first)
    await user.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    // Both answers are visible: opening the second did not collapse the first.
    expect(screen.getByText(/Separated they live in Bookmarksgrove\./)).toBeInTheDocument()
    expect(screen.getByText(/A small river named Duden flows by their place/)).toBeInTheDocument()
  })
})
