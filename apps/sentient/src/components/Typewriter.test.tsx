import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { Typewriter } from './Typewriter'

describe('Typewriter', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the first phrase as the headline accent', () => {
    render(<Typewriter />)
    expect(screen.getByText('in Half the Time')).toBeInTheDocument()
    expect(screen.getByText('in Half the Time')).toHaveClass('text-gradient')
  })

  it('cycles through every phrase and wraps around', async () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'],
    })
    render(<Typewriter />)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2400)
    })
    expect(screen.getByText('at Any Scale')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2400)
    })
    expect(screen.getByText('with Full Control')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2400)
    })
    expect(screen.getByText('in Half the Time')).toBeInTheDocument()
  })
})
