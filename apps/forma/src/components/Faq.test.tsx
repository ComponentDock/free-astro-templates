import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Faq from './Faq'

const questions = [
  'How does the design consultation work?',
  'How long does a typical project take?',
  'Can you work within my budget?',
  'Do you offer packages for different project sizes?',
  'Can you work with clients remotely?',
]

describe('Faq island', () => {
  it('renders the heading and five accordion questions with none open', () => {
    render(<Faq />)
    expect(screen.getByText('FAQ')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()

    const buttons = questions.map((question) => screen.getByRole('button', { name: question }))
    expect(buttons).toHaveLength(5)
    for (const button of buttons) {
      expect(button).toHaveAttribute('aria-expanded', 'false')
    }
    // The reference starts with no panel open, so no answer ships.
    expect(
      screen.queryByText(/We visit your space, discuss your goals and lifestyle/),
    ).not.toBeInTheDocument()
  })

  it('expands an answer when its toggle is activated and collapses it again', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: questions[0]! })
    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByText(/We visit your space, discuss your goals and lifestyle/),
    ).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByText(/We visit your space, discuss your goals and lifestyle/),
    ).not.toBeInTheDocument()
  })

  it('keeps only one panel open at a time', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    await user.click(screen.getByRole('button', { name: questions[0]! }))
    await user.click(screen.getByRole('button', { name: questions[2]! }))
    expect(screen.getByRole('button', { name: questions[0]! })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByRole('button', { name: questions[2]! })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(
      screen.queryByText(/We visit your space, discuss your goals and lifestyle/),
    ).not.toBeInTheDocument()
    expect(
      screen.getByText(/We are transparent about pricing from the first proposal/),
    ).toBeInTheDocument()
  })
})
