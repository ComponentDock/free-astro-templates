import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

describe('FaqAccordion', () => {
  it('renders the three accordion questions collapsed', () => {
    render(<FaqAccordion />)

    for (const name of [
      /How do I get started\?/,
      /Is Blush available on mobile\?/,
      /Can I cancel anytime\?/,
    ]) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument()
      expect(screen.getByRole('button', { name })).toHaveAttribute('aria-expanded', 'false')
    }
    expect(
      screen.queryByText(/Download the app from the store of your choice/i),
    ).not.toBeInTheDocument()
  })

  it('expands an answer on click and collapses it on a second click', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const question = screen.getByRole('button', { name: /How do I get started\?/ })
    await user.click(question)

    expect(screen.getByText(/Download the app from the store of your choice/i)).toBeInTheDocument()
    expect(question).toHaveAttribute('aria-expanded', 'true')

    await user.click(question)
    expect(
      screen.queryByText(/Download the app from the store of your choice/i),
    ).not.toBeInTheDocument()
    expect(question).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps only one question open at a time', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    await user.click(screen.getByRole('button', { name: /How do I get started\?/ }))
    await user.click(screen.getByRole('button', { name: /Can I cancel anytime\?/ }))

    expect(
      screen.queryByText(/Download the app from the store of your choice/i),
    ).not.toBeInTheDocument()
    expect(screen.getByText(/no questions asked/i)).toBeInTheDocument()
  })
})
