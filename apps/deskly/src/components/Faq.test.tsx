import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Faq } from './Faq'

const questions = [
  'Can I try Deskly before committing?',
  'Do you have meeting rooms available?',
  'Is the space really open 24/7?',
  'Can I receive mail and packages?',
  'What is the cancellation policy?',
]

describe('Faq', () => {
  it('renders the section heading and five question items', () => {
    render(<Faq />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()

    for (const question of questions) {
      expect(screen.getByRole('button', { name: question, expanded: false })).toBeInTheDocument()
    }
    expect(screen.getByText(/Still have questions\?/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact our team' })).toHaveAttribute(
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
      expect(screen.getByRole('button', { name: question })).toHaveAttribute(
        'aria-controls',
        `faq-answer-${questions.indexOf(question)}`,
      )
    }
    expect(screen.queryByText(/free day pass/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/booked by the hour/i)).not.toBeInTheDocument()
  })

  it('reveals the answer when a question is activated, and collapses it again', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const question = screen.getByRole('button', { name: 'Can I try Deskly before committing?' })
    await user.click(question)

    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/free day pass/i)).toBeInTheDocument()
    expect(document.getElementById('faq-answer-0')).toHaveClass('grid-rows-[1fr]', 'opacity-100')

    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/free day pass/i)).not.toBeInTheDocument()
    expect(document.getElementById('faq-answer-0')).toHaveClass('grid-rows-[0fr]', 'opacity-0')
  })

  it('keeps a single answer open — activating another collapses the previous one', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: 'Can I try Deskly before committing?' })
    const second = screen.getByRole('button', { name: 'Do you have meeting rooms available?' })

    await user.click(first)
    await user.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText(/free day pass/i)).not.toBeInTheDocument()
    expect(screen.getByText(/booked by the hour/i)).toBeInTheDocument()
  })
})
