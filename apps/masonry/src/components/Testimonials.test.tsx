import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Testimonials from './Testimonials'

describe('Testimonials', () => {
  it('renders the section heading and the first quote', () => {
    render(<Testimonials />)

    expect(screen.getByRole('heading', { level: 2, name: 'Testimonials' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Falcon Astle' })).toBeInTheDocument()
    expect(screen.getByRole('blockquote')).toHaveTextContent(/turned our brief into a landmark/)
    expect(screen.getByText('Google Android')).toBeInTheDocument()
  })

  it('cycles to the next quote and advances the counter', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    const initial = screen.getByRole('blockquote').textContent
    await user.click(screen.getByRole('button', { name: 'Next testimonial' }))

    expect(screen.getByRole('blockquote').textContent).not.toBe(initial)
    expect(screen.getByRole('blockquote')).toHaveTextContent(
      /first sketch to the final walkthrough/,
    )
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('wraps back to the last quote from the first with prev', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    await user.click(screen.getByRole('button', { name: 'Previous testimonial' }))

    expect(screen.getByRole('blockquote')).toHaveTextContent(/balance light and material/)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('wraps from the last quote back to the first with next', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    const next = screen.getByRole('button', { name: 'Next testimonial' })
    await user.click(next)
    await user.click(next)
    await user.click(next)

    expect(screen.getByRole('blockquote')).toHaveTextContent(/turned our brief into a landmark/)
    expect(screen.getByText('1')).toBeInTheDocument()
  })
})
