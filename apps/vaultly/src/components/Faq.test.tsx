import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Faq } from './Faq'

const questions = [
  'How does the AI financial advisor work?',
  'Is my financial data secure?',
  "What's the difference between Finley and a robo-advisor?",
  'Can I talk to a human advisor?',
  'What happens to my existing investments?',
  'Can I cancel my free trial anytime?',
]

describe('Faq', () => {
  it('renders the heading, six questions, and the contact support link', () => {
    render(<Faq />)

    expect(screen.getByRole('heading', { name: 'Frequently Asked Questions' })).toBeInTheDocument()

    const items = screen.getAllByRole('button', { name: /^(How|Is|What|Can)/ })
    expect(items).toHaveLength(6)

    expect(screen.getByText(/Still have questions\?/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact support' })).toHaveAttribute(
      'href',
      '#contact',
    )
  })

  it('starts with every answer collapsed and absent from the DOM', () => {
    render(<Faq />)

    for (const question of questions) {
      expect(screen.getByRole('button', { name: question })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    }
    expect(screen.queryByText(/analyzes your accounts/i)).not.toBeInTheDocument()
  })

  it('expands and collapses an answer when its question is activated', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const question = screen.getByRole('button', { name: /How does the AI financial advisor work/ })
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(question).toHaveAttribute('aria-controls', 'faq-answer-0')
    expect(screen.queryByText(/analyzes your accounts/i)).not.toBeInTheDocument()

    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/analyzes your accounts/i)).toBeInTheDocument()
    expect(document.getElementById('faq-answer-0')).toHaveClass('grid-rows-[1fr]', 'opacity-100')

    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/analyzes your accounts/i)).not.toBeInTheDocument()
    expect(document.getElementById('faq-answer-0')).toHaveClass('grid-rows-[0fr]', 'opacity-0')
  })

  it('keeps a single answer open — activating another collapses the previous one', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    await user.click(screen.getByRole('button', { name: /Is my financial data secure/ }))
    expect(screen.getByText(/256-bit bank-level encryption/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Can I talk to a human advisor/ }))
    expect(screen.queryByText(/256-bit bank-level encryption/)).not.toBeInTheDocument()
    expect(screen.getByText(/Premium plans include unlimited access/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Is my financial data secure/ })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByRole('button', { name: /Can I talk to a human advisor/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })
})
