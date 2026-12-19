import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

describe('FaqAccordion', () => {
  it('renders the five question buttons, all collapsed', () => {
    render(<FaqAccordion />)

    for (const question of [
      'How far in advance should we book?',
      'What is your pricing structure?',
      'Do you travel for destination weddings?',
      'How involved will we be in the planning?',
      'What happens if it rains on our outdoor wedding?',
    ]) {
      expect(screen.getByRole('button', { name: question })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    }
  })

  it('expands and collapses a question, revealing its answer', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: 'How far in advance should we book?' })
    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/We recommend booking 12–18 months ahead/)).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/We recommend booking 12–18 months ahead/)).not.toBeInTheDocument()
  })

  it('keeps only one answer open at a time', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    await user.click(screen.getByRole('button', { name: 'How far in advance should we book?' }))
    await user.click(screen.getByRole('button', { name: 'What is your pricing structure?' }))

    expect(
      screen.getByRole('button', { name: 'How far in advance should we book?' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'What is your pricing structure?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.queryByText(/We recommend booking 12–18 months ahead/)).not.toBeInTheDocument()
    expect(screen.getByText(/detailed proposal with no surprises/)).toBeInTheDocument()
  })
})
