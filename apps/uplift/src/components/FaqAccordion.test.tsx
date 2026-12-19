import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FaqAccordion } from './FaqAccordion'

describe('FaqAccordion', () => {
  it('shows the five question buttons with the first answer open', () => {
    render(<FaqAccordion />)

    const questions = [
      'Are my donations tax-deductible?',
      'How are my funds allocated?',
      'Can I volunteer remotely?',
      'Can I set up a recurring donation?',
      'Do you work internationally?',
    ]
    for (const question of questions) {
      expect(screen.getByRole('button', { name: question })).toBeInTheDocument()
    }

    const first = screen.getByRole('button', { name: 'Are my donations tax-deductible?' })
    expect(first).toHaveAttribute('aria-expanded', 'true')
    const firstPanel = screen.getByRole('region', { name: 'Are my donations tax-deductible?' })
    expect(firstPanel).toHaveClass('block')
    expect(firstPanel).toHaveTextContent(/registered 501\(c\)\(3\)/)
  })

  it('expands and collapses an answer when its question is toggled', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: 'Are my donations tax-deductible?' })
    expect(first).toHaveAttribute('aria-expanded', 'true')
    const firstPanel = screen.getByRole('region', { name: 'Are my donations tax-deductible?' })
    expect(firstPanel).toHaveClass('block')

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(firstPanel).toHaveClass('hidden')
  })

  it('keeps a single answer open at a time', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const third = screen.getByRole('button', { name: 'Can I volunteer remotely?' })
    await user.click(third)

    expect(third).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: 'Can I volunteer remotely?' })).toHaveTextContent(
      /virtual volunteering opportunities/,
    )

    const first = screen.getByRole('button', { name: 'Are my donations tax-deductible?' })
    expect(first).toHaveAttribute('aria-expanded', 'false')
  })
})
