import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Faq from './Faq'

describe('Faq island', () => {
  it('renders the heading and five accordion questions', () => {
    render(<Faq />)

    expect(screen.getByText('FAQ')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()

    const questions = [
      'Do I need an appointment?',
      'How long does a typical haircut take?',
      "What if I'm not sure what style I want?",
      "Do you cut children's hair?",
      'What products do you use?',
    ]
    for (const q of questions) {
      const button = screen.getByRole('button', { name: q })
      expect(button).toBeInTheDocument()
      // The reference starts with none open.
      expect(button).toHaveAttribute('aria-expanded', 'false')
    }
    expect(screen.queryByText(/Walk-ins are always welcome/)).not.toBeInTheDocument()
  })

  it('expands an answer when its toggle is activated and collapses it again', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: 'Do I need an appointment?' })
    expect(screen.queryByText(/Walk-ins are always welcome/)).not.toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Walk-ins are always welcome/)).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/Walk-ins are always welcome/)).not.toBeInTheDocument()
  })

  it('keeps a single panel open at a time', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: 'Do I need an appointment?' })
    const second = screen.getByRole('button', { name: 'How long does a typical haircut take?' })

    await user.click(first)
    await user.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText(/Walk-ins are always welcome/)).not.toBeInTheDocument()
    expect(screen.getByText(/A classic haircut takes about 30 minutes/)).toBeInTheDocument()
  })
})
