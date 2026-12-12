import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ExpertWords from './ExpertWords'

describe('ExpertWords island', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the headline with the first rotating word', () => {
    render(<ExpertWords />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/We Are Expert in/)
    expect(screen.getByText('Web Apps')).toBeInTheDocument()
  })

  it('cycles through the typed words over time and wraps around', () => {
    vi.useFakeTimers()
    render(<ExpertWords />)

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(screen.getByText('WordPress')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(screen.getByText('Mobile Apps')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(screen.getByText('Web Apps')).toBeInTheDocument()
  })

  it('clears the rotation interval on unmount', () => {
    vi.useFakeTimers()
    const { unmount } = render(<ExpertWords />)
    expect(vi.getTimerCount()).toBe(1)

    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
