import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Countdown } from './Countdown'

afterEach(() => {
  vi.useRealTimers()
})

describe('Countdown', () => {
  it('renders Days, Hours, Minutes, and Seconds boxes that tick down', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2032-03-10T00:00:00Z'))
    const deadline = new Date('2032-03-12T14:36:48Z').getTime()
    render(<Countdown deadline={deadline} />)
    expect(screen.getByText('Days')).toBeInTheDocument()
    expect(screen.getByText('Hours')).toBeInTheDocument()
    expect(screen.getByText('Minutes')).toBeInTheDocument()
    expect(screen.getByText('Seconds')).toBeInTheDocument()
    expect(screen.getByText('02')).toBeInTheDocument()
    expect(screen.getByText('14')).toBeInTheDocument()
    expect(screen.getByText('36')).toBeInTheDocument()
    expect(screen.getByText('48')).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.getByText('47')).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(60_000)
    })
    expect(screen.getByText('35')).toBeInTheDocument()
  })

  it('shows zeros once the deadline has passed', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2032-03-10T00:00:00Z'))
    render(<Countdown deadline={new Date('2032-03-01T00:00:00Z').getTime()} />)
    expect(screen.getAllByText('00')).toHaveLength(4)
  })

  it('clears its interval on unmount', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2032-03-10T00:00:00Z'))
    const deadline = new Date('2032-03-12T14:36:48Z').getTime()
    const { unmount } = render(<Countdown deadline={deadline} />)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
