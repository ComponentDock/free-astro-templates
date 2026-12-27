import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Carousel } from './Carousel'

describe('Carousel', () => {
  it('renders the first slide with quote badge, avatar and Customer label', () => {
    render(<Carousel />)
    expect(screen.getByText('Sarah Mitchell')).toBeInTheDocument()
    expect(screen.getByText('Customer')).toBeInTheDocument()
    const avatar = screen.getByRole('img', { name: /customer/i })
    expect(avatar.getAttribute('src')).toMatch(/picsum\.photos\/seed\/shanti-customer-1\//)
    expect(screen.getByText(/Shanti completely transformed/)).toBeInTheDocument()
  })

  it('advances slides via the next control', async () => {
    const user = userEvent.setup()
    render(<Carousel />)
    expect(screen.getByText('Sarah Mitchell')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /next/i }))
    expect(screen.getByText('David Chen')).toBeInTheDocument()
    expect(screen.queryByText('Sarah Mitchell')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /previous/i }))
    expect(screen.getByText('Sarah Mitchell')).toBeInTheDocument()
  })

  it('wraps around at both ends of the carousel', async () => {
    const user = userEvent.setup()
    render(<Carousel />)
    await user.click(screen.getByRole('button', { name: /previous/i }))
    expect(screen.getByText('Emily Watson')).toBeInTheDocument() // index 4 (wrap back)
    await user.click(screen.getByRole('button', { name: /next/i }))
    expect(screen.getByText('Sarah Mitchell')).toBeInTheDocument() // index 0 (wrap forward)
  })

  it('moves to a slide via the dot controls', async () => {
    const user = userEvent.setup()
    render(<Carousel />)
    const dots = screen.getAllByRole('button', { name: /go to slide/i })
    expect(dots.length).toBe(5)
    expect(dots[0]).toHaveAttribute('aria-current', 'true')
    await user.click(dots[2]!)
    expect(dots[2]).toHaveAttribute('aria-current', 'true')
    expect(screen.getByText('Amelia Rodriguez')).toBeInTheDocument()
  })
})
