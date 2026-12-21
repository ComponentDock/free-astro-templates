import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Faq } from './Faq'

const questions = [
  'How do I book a guest on the show?',
  'How often are new episodes released?',
  'Where can I listen to Airwave?',
  'How can my company sponsor the show?',
  'Can I suggest a topic for an episode?',
]

describe('Faq', () => {
  it('renders the heading and five question items', () => {
    render(<Faq />)

    expect(screen.getByRole('heading', { name: 'Frequently Asked Questions' })).toBeInTheDocument()
    for (const question of questions) {
      expect(screen.getByRole('button', { name: question })).toBeInTheDocument()
    }
  })

  it('keeps the first item open by default', () => {
    render(<Faq />)

    expect(screen.getByRole('button', { name: /How do I book a guest/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByText(/We respond to every pitch within two weeks/)).toBeInTheDocument()
  })

  it('toggles an answer open and closed, reflecting aria-expanded', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const first = screen.getByRole('button', { name: /How do I book a guest/ })
    expect(first).toHaveAttribute('aria-expanded', 'true')

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    // The panel stays in the DOM and is hidden with the `hidden` class,
    // exactly like the reference.
    expect(document.getElementById('faq-panel-0')).toHaveClass('hidden')
    expect(document.getElementById('faq-panel-0')).not.toHaveClass('pb-5')

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
  })

  it('opens another item and collapses the previously open one', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    await user.click(screen.getByRole('button', { name: /Where can I listen to Airwave/ }))

    expect(screen.getByRole('button', { name: /How do I book a guest/ })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByRole('button', { name: /Where can I listen to Airwave/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByText(/Amazon Music/)).toBeInTheDocument()
  })
})
