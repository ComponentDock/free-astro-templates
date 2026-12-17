import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Faq from './Faq'

const questions = [
  'How quickly can I get started with Endpoint?',
  'What protocols does the API Gateway support?',
  'How does pricing scale with API volume?',
  'Can I import my existing API into Endpoint?',
  'What kind of support do you offer?',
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
      screen.queryByText(/make your first API call in under 5 minutes/),
    ).not.toBeInTheDocument()
  })

  it('expands an answer when its toggle is activated and collapses it again', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: questions[0]! })
    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/make your first API call in under 5 minutes/)).toBeInTheDocument()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByText(/make your first API call in under 5 minutes/),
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
      screen.queryByText(/make your first API call in under 5 minutes/),
    ).not.toBeInTheDocument()
    expect(screen.getByText(/generous free tier limits/)).toBeInTheDocument()
  })
})
