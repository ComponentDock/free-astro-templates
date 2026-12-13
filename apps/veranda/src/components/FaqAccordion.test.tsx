import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FAQS } from '../content'
import FaqAccordion from './FaqAccordion'

describe('FaqAccordion', () => {
  it('renders all five questions closed, with no panel mounted', () => {
    render(<FaqAccordion />)

    for (const faq of FAQS) {
      const button = screen.getByRole('button', { name: faq.question })
      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveAttribute('aria-controls', `faq-panel-${FAQS.indexOf(faq)}`)
    }
    expect(screen.queryByRole('region')).toBeNull()
    expect(document.querySelectorAll('[id^="faq-panel-"]')).toHaveLength(0)
  })

  it('opens a question with its panel and the rotated icon', () => {
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: FAQS[0].question })
    fireEvent.click(first)

    expect(first).toHaveAttribute('aria-expanded', 'true')
    const panel = screen.getByRole('region', { name: FAQS[0].question })
    expect(panel).toHaveAttribute('id', 'faq-panel-0')
    expect(panel).toHaveTextContent(FAQS[0].answer)
    expect(first.querySelector('span:last-child')).toHaveClass('rotate-45')
  })

  it('is exclusive: opening a second question closes the first', () => {
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: FAQS[0].question })
    const second = screen.getByRole('button', { name: FAQS[1].question })

    fireEvent.click(first)
    fireEvent.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByRole('region', { name: FAQS[0].question })).toBeNull()
    expect(screen.getByRole('region', { name: FAQS[1].question })).toBeInTheDocument()
  })

  it('toggles the open question shut again', () => {
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: FAQS[0].question })
    fireEvent.click(first)
    fireEvent.click(first)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('region')).toBeNull()
  })

  it('toggles from the keyboard with Enter and Space', async () => {
    const user = userEvent.setup()
    render(<FaqAccordion />)

    const first = screen.getByRole('button', { name: FAQS[0].question })
    first.focus()
    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(first).toHaveFocus()

    await user.keyboard(' ')
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(first).toHaveFocus()
  })
})
