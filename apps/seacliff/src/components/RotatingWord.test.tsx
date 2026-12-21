import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RotatingWord, rotatingWords } from './RotatingWord'

afterEach(() => {
  vi.useRealTimers()
})

describe('RotatingWord', () => {
  it('renders the first rotating word as an accent span', () => {
    render(<RotatingWord />)

    const span = screen.getByText(rotatingWords[0])
    expect(span).toBeInTheDocument()
    expect(span).toHaveClass('text-accent-400')
  })

  it('rotates the headline word on an interval', () => {
    vi.useFakeTimers()
    render(<RotatingWord />)

    expect(screen.getByText(rotatingWords[0])).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(2200)
    })
    expect(screen.getByText(rotatingWords[1])).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(2200)
    })
    expect(screen.getByText(rotatingWords[2])).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(2200)
    })
    expect(screen.getByText(rotatingWords[0])).toBeInTheDocument()
  })

  it('clears the rotation interval on unmount', () => {
    vi.useFakeTimers()
    const { unmount } = render(<RotatingWord />)
    unmount()
    expect(() => {
      act(() => {
        vi.advanceTimersByTime(10000)
      })
    }).not.toThrow()
  })
})
