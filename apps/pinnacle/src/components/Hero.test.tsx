import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the headline and a Details button', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: 'Dream Heaven City' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Details' })).toHaveAttribute('href', '#about')
  })

  it('shows the first photo and hides the other two behind aria-hidden', () => {
    render(<Hero />)
    const first = screen.getByRole('img', { name: 'City skyline at dusk' })
    expect(first).toHaveAttribute('src', 'https://picsum.photos/seed/pinnacle-hero-1/1600/900')
    const hidden = document.querySelectorAll('[aria-hidden="true"] img')
    expect(hidden).toHaveLength(2)
    expect(hidden[0]).toHaveAttribute('src', 'https://picsum.photos/seed/pinnacle-hero-2/1600/900')
    expect(hidden[1]).toHaveAttribute('src', 'https://picsum.photos/seed/pinnacle-hero-3/1600/900')
  })

  it('navigates slides with the next and previous buttons', async () => {
    const user = userEvent.setup()
    render(<Hero />)
    expect(screen.getAllByRole('button', { name: /Go to slide/ })).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 2' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await user.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 1' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('jumps to a slide via the dot indicators', async () => {
    const user = userEvent.setup()
    render(<Hero />)
    await user.click(screen.getByRole('button', { name: 'Go to slide 3' }))
    expect(screen.getByRole('button', { name: 'Go to slide 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('wraps to the last slide from the first with the previous button', async () => {
    const user = userEvent.setup()
    render(<Hero />)
    await user.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })
})
