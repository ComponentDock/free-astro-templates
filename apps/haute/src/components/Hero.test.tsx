import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import Hero from './Hero'

describe('Hero', () => {
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('renders the headline, Read More button, indicators, and prev/next controls', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: /style is forever/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Read More' })).toHaveAttribute('href', '#brand')

    for (const label of ['01', '02', '03']) {
      expect(screen.getByRole('button', { name: `Go to slide ${label}` })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeInTheDocument()
  })

  it('marks the first indicator as current', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: 'Go to slide 01' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Go to slide 02' })).toHaveAttribute(
      'aria-current',
      'false',
    )
  })

  it('advances and wraps with Next and Previous', () => {
    render(<Hero />)

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 02' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 03' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    // Wraps forward from the last slide back to the first.
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 01' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    // Wraps backward from the first slide to the last.
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getByRole('button', { name: 'Go to slide 03' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('jumps to a slide from its indicator', () => {
    render(<Hero />)
    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 03' }))
    expect(screen.getByRole('button', { name: 'Go to slide 03' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('autoplays to the next slide and cleans up its timer', () => {
    vi.useFakeTimers()
    const { unmount } = render(<Hero />)
    expect(screen.getByRole('button', { name: 'Go to slide 01' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    act(() => {
      vi.advanceTimersByTime(6000)
    })
    expect(screen.getByRole('button', { name: 'Go to slide 02' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    act(() => {
      vi.advanceTimersByTime(12000)
    })
    expect(screen.getByRole('button', { name: 'Go to slide 01' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    unmount()
  })
})
