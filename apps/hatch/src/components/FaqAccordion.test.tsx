import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqAccordion from './FaqAccordion'

const questions = [
  'Are your Templates responsive?',
  'Does it have all the plugin as mentioned?',
  'Can i use the these theme for my client?',
]

describe('FaqAccordion island', () => {
  it('renders all three questions collapsed', () => {
    render(<FaqAccordion />)

    for (const question of questions) {
      const button = screen.getByRole('button', { name: question })
      expect(button).toHaveAttribute('aria-expanded', 'false')
    }
    expect(screen.getByText(/Fast, responsive, and pixel-perfect/)).not.toBeVisible()
  })

  it('expands a question on click and collapses it again', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const button = screen.getByRole('button', { name: 'Are your Templates responsive?' })
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Fast, responsive, and pixel-perfect/)).toBeVisible()

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(/Fast, responsive, and pixel-perfect/)).not.toBeVisible()
  })

  it('keeps the accordion single-open: opening another question collapses the first', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: 'Are your Templates responsive?' })
    const second = screen.getByRole('button', { name: 'Does it have all the plugin as mentioned?' })

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')

    await user.click(second)
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(/Fast, responsive, and pixel-perfect/)).not.toBeVisible()
    expect(screen.getByText(/Every plugin listed on the feature sheet/)).toBeVisible()
  })
})
